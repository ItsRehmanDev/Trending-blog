import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id || session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    await connectDB();

    // Check if user is admin
    const user = await User.findById(userId);
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    const { postId, action, reason } = await request.json();

    if (!postId || !action) {
      return NextResponse.json(
        { error: "Post ID and action required" },
        { status: 400 }
      );
    }

    const post = await Post.findById(postId);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (action === "approve") {
      post.status = "approved";
      post.reviewed = true;
      post.rejection_reason = "";
      post.approvedBy = userId;
      post.approvedAt = new Date();
      post.publishedAt = new Date();
      await post.save();

      // Notify author
      const Notification = (await import("@/models/Notification")).default;
      await Notification.create({
        recipient: post.author,
        sender: userId,
        type: "post_approved",
        post: post._id,
        message: `Your post "${post.title}" has been approved.`,
        read: false,
      });

      return NextResponse.json({
        message: "Post approved successfully",
        post,
      });
    } else if (action === "decline" || action === "reject") {
      post.status = "rejected";
      post.reviewed = true;
      post.rejection_reason = reason || "Not specified";
      post.approvedBy = userId;
      post.approvedAt = new Date();
      await post.save();

      // Notify author
      const Notification = (await import("@/models/Notification")).default;
      await Notification.create({
        recipient: post.author,
        sender: userId,
        type: "post_rejected",
        post: post._id,
        message: `Your post "${post.title}" was rejected. Reason: ${
          post.rejection_reason
        }`,
        read: false,
      });

      return NextResponse.json({
        message: "Post rejected successfully",
        post,
      });
    } else {
      return NextResponse.json({ error: "Invalid action" }, { status: 400 });
    }
  } catch (error) {
    console.error("Approve/decline post error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
