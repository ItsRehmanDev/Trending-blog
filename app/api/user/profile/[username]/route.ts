import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Post from "@/models/Post";
import Like from "@/models/Like";
import Comment from "@/models/Comment";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ username: string }> },
) {
  try {
    await connectDB();
    const { username } = await params;

    const user = await User.findOne({ username }).select("-password");

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Get user's posts
    const posts = await Post.find({ author: user._id, status: "approved" })
      .populate("category", "name color")
      .sort({ createdAt: -1 })
      .lean();

    // Get total likes on user's posts
    const postIds = posts.map((p) => p._id);
    const totalLikes = await Like.countDocuments({ post: { $in: postIds } });

    // Get total comments on user's posts
    const totalComments = await Comment.countDocuments({
      post: { $in: postIds },
    });

    return NextResponse.json({
      username: user.username,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
      totalPosts: posts.length,
      totalLikes,
      totalComments,
      posts: posts.map((post) => ({
        _id: post._id,
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        thumbnail: post.thumbnail,
        likes: post.likes,
        views: post.views,
        createdAt: post.createdAt,
        category: post.category,
      })),
    });
  } catch (error) {
    console.error("Get user profile error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
