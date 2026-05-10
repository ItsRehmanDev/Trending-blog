import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Post from "@/models/Post";
import Comment from "@/models/Comment";
import Like from "@/models/Like";
import Notification from "@/models/Notification";

export async function DELETE(request: NextRequest) {
  try {
    // Get authenticated user
    const session = await getServerSession(authOptions);

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Connect to database
    await connectDB();

    const userEmail = session.user.email;

    // Find user
    const user = await User.findOne({ email: userEmail });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const userId = user._id;

    // Delete all user's posts
    await Post.deleteMany({ author: userId });

    // Delete all user's comments
    await Comment.deleteMany({ author: userId });

    // Delete all likes from user
    await Like.deleteMany({ user: userId });

    // Delete all notifications for user
    await Notification.deleteMany({ recipient: userId });

    // Delete all notifications created by user
    await Notification.deleteMany({ sender: userId });

    // Delete the user
    await User.findByIdAndDelete(userId);

    return NextResponse.json(
      { message: "Account deleted successfully" },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Delete account error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete account" },
      { status: 500 },
    );
  }
}
