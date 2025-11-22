import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Like from "@/models/Like";
import Comment from "@/models/Comment";
import User from "@/models/User";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const userId = (session.user as any).id;

    // Get user's posts
    const posts = await Post.find({ author: userId, status: "published" })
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

    // Get user data for joined date
    const user = await User.findById(userId);

    return NextResponse.json({
      totalPosts: posts.length,
      totalLikes,
      totalComments,
      joinedDate: user?.createdAt,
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
    console.error("Dashboard error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
