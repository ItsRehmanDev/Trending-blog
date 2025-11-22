import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Post from "@/models/Post";
import Like from "@/models/Like";
import Comment from "@/models/Comment";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user || (session.user as any).role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalLikes = await Like.countDocuments();
    const totalComments = await Comment.countDocuments();

    const viewsResult = await Post.aggregate([
      { $group: { _id: null, totalViews: { $sum: "$views" } } },
    ]);
    const totalViews = viewsResult[0]?.totalViews || 0;

    const recentPosts = await Post.find()
      .populate("author", "username email")
      .populate("category", "name color")
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    const recentUsers = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return NextResponse.json({
      totalUsers,
      totalPosts,
      totalLikes,
      totalComments,
      totalViews,
      recentPosts,
      recentUsers,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
