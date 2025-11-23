import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Like from "@/models/Like";
import Post from "@/models/Post";
import mongoose from "mongoose";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const { postId } = await request.json();
    const userId = (session.user as any).id;

    if (!postId) {
      return NextResponse.json({ error: "Post ID required" }, { status: 400 });
    }

    // Validate if postId is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 });
    }

    // Get post to find author
    const post = await Post.findById(postId).select("author title");

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Check if already liked
    const existingLike = await Like.findOne({ user: userId, post: postId });

    if (existingLike) {
      // Unlike
      await Like.deleteOne({ _id: existingLike._id });
      await Post.findByIdAndUpdate(postId, { $inc: { likes: -1 } });

      return NextResponse.json({ liked: false, message: "Post unliked" });
    } else {
      // Like
      await Like.create({ user: userId, post: postId });
      await Post.findByIdAndUpdate(postId, { $inc: { likes: 1 } });

      // Create notification for post author (if not liking own post)
      if (post.author.toString() !== userId) {
        const Notification = (await import("@/models/Notification")).default;
        const User = (await import("@/models/User")).default;

        const liker = await User.findById(userId).select("username");

        await Notification.create({
          recipient: post.author,
          sender: userId,
          type: "like",
          post: postId,
          message: `${liker?.username || "Someone"} liked your post "${
            post.title
          }"`,
          read: false,
        });
      }

      return NextResponse.json({ liked: true, message: "Post liked" });
    }
  } catch (error) {
    console.error("Like error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Check if user has liked a post
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ liked: false });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");
    const userId = (session.user as any).id;

    if (!postId) {
      return NextResponse.json({ liked: false });
    }

    // Validate if postId is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(postId)) {
      return NextResponse.json({ liked: false });
    }

    const like = await Like.findOne({ user: userId, post: postId });

    return NextResponse.json({ liked: !!like });
  } catch (error) {
    console.error("Check like error:", error);
    return NextResponse.json({ liked: false });
  }
}
