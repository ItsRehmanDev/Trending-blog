import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Analytics from "@/models/Analytics";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Post from "@/models/Post";

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");
    const days = parseInt(searchParams.get("days") || "30");

    const userId = (session.user as any).id;
    const userRole = (session.user as any).role;

    // Access Control
    if (userRole !== "admin") {
      if (!postId) {
        return NextResponse.json(
          { error: "Post ID required for non-admins" },
          { status: 403 }
        );
      }

      // Verify ownership
      const post = await Post.findById(postId);
      if (!post || post.author.toString() !== userId) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
      }
    }

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const query: any = { date: { $gte: startDate } };
    if (postId) {
      query.post = postId;
    }

    const analytics = await Analytics.find(query)
      .populate("post", "title slug")
      .sort({ date: -1 });

    return NextResponse.json(analytics);
  } catch (error) {
    console.error("Get analytics error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
