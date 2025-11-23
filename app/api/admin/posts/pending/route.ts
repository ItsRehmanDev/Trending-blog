import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import { authMiddleware } from "@/lib/middleware";

export async function GET(request: NextRequest) {
  try {
    const userId = await authMiddleware(request);
    if (!userId || typeof userId !== "string") {
      return userId as NextResponse;
    }

    await connectDB();

    // Check if user is admin
    const user = await User.findById(userId);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    // Get all pending posts (not approved and not reviewed)
    const pendingPosts = await Post.find({
      approved: false,
      $or: [{ reviewed: { $exists: false } }, { reviewed: false }],
    })
      .populate("author", "username avatar email")
      .populate("category", "name slug color")
      .sort({ createdAt: -1 })
      .select("-content");

    return NextResponse.json({
      posts: pendingPosts,
      total: pendingPosts.length,
    });
  } catch (error) {
    console.error("Get pending posts error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
