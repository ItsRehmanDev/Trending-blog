import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 401 }
      );
    }

    await connectDB();

    // Check if user is admin
    const user = await User.findById(session.user.id);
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
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { error: errorMessage, details: String(error) },
      { status: 500 }
    );
  }
}
