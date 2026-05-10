import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Comment from "@/models/Comment";
import Post from "@/models/Post";
import mongoose from "mongoose";

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");

    if (!postId) {
      return NextResponse.json(
        { error: "Post ID is required" },
        { status: 400 }
      );
    }

    // Validate if postId is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return NextResponse.json([], { status: 200 });
    }

    const comments = await Comment.find({ post: postId, parentComment: null })
      .populate("author", "username avatar")
      .populate({
        path: "replies",
        populate: { path: "author", select: "username avatar" },
      })
      .sort({ createdAt: -1 });

    return NextResponse.json(comments);
  } catch (error) {
    console.error("Get comments error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { postId, content, parentCommentId } = await request.json();
    const userId = (session.user as any).id;

    if (!postId || !content) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const comment = await Comment.create({
      post: postId,
      author: userId,
      content,
      parentComment: parentCommentId || null,
    });

    await Post.findByIdAndUpdate(postId, { $inc: { comments_count: 1 } });

    if (parentCommentId) {
      await Comment.findByIdAndUpdate(parentCommentId, {
        $push: { replies: comment._id },
      });

      // Notification for reply
      const parentComment = await Comment.findById(parentCommentId).select(
        "author"
      );
      if (parentComment && parentComment.author.toString() !== userId) {
        const Notification = (await import("@/models/Notification")).default;
        const User = (await import("@/models/User")).default;
        const Post = (await import("@/models/Post")).default;

        const commenter = await User.findById(userId).select("username");
        const post = await Post.findById(postId).select("title");

        await Notification.create({
          recipient: parentComment.author,
          sender: userId,
          type: "reply",
          post: postId,
          comment: comment._id,
          message: `${
            commenter?.username || "Someone"
          } replied to your comment on "${post?.title || "a post"}"`,
          read: false,
        });
      }
    } else {
      // Notification for new comment on post
      const Post = (await import("@/models/Post")).default;
      const post = await Post.findById(postId).select("author title");

      if (post && post.author.toString() !== userId) {
        const Notification = (await import("@/models/Notification")).default;
        const User = (await import("@/models/User")).default;

        const commenter = await User.findById(userId).select("username");

        await Notification.create({
          recipient: post.author,
          sender: userId,
          type: "comment",
          post: postId,
          comment: comment._id,
          message: `${
            commenter?.username || "Someone"
          } commented on your post "${post.title}"`,
          read: false,
        });
      }
    }

    const populatedComment = await Comment.findById(comment._id).populate(
      "author",
      "username avatar"
    );

    return NextResponse.json(populatedComment, { status: 201 });
  } catch (error) {
    console.error("Create comment error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
