import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Bookmark from "@/models/Bookmark";
import Post from "@/models/Post";
import mongoose from "mongoose";

// Toggle bookmark
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { postId } = await request.json();
    if (!postId || !mongoose.Types.ObjectId.isValid(postId)) {
      return NextResponse.json({ error: "Invalid post id" }, { status: 400 });
    }

    const existing = await Bookmark.findOne({
      user: session.user.id,
      post: postId,
    });

    if (existing) {
      await Bookmark.deleteOne({ _id: existing._id });
      await Post.findByIdAndUpdate(postId, { $inc: { bookmarks_count: -1 } });
      return NextResponse.json({ bookmarked: false });
    }

    await Bookmark.create({ user: session.user.id, post: postId });
    await Post.findByIdAndUpdate(postId, { $inc: { bookmarks_count: 1 } });
    return NextResponse.json({ bookmarked: true });
  } catch (error) {
    console.error("Bookmark error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// Fetch current user's bookmarks or check single post
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ bookmarks: [], bookmarked: false });
    }

    await connectDB();
    const { searchParams } = new URL(request.url);
    const postId = searchParams.get("postId");

    if (postId && mongoose.Types.ObjectId.isValid(postId)) {
      const bookmarked = await Bookmark.exists({
        user: session.user.id,
        post: postId,
      });
      return NextResponse.json({ bookmarked: !!bookmarked });
    }

    const bookmarks = await Bookmark.find({ user: session.user.id })
      .populate({
        path: "post",
        populate: [
          { path: "author", select: "username avatar" },
          { path: "category", select: "name slug color" },
        ],
      })
      .sort({ createdAt: -1 });

    return NextResponse.json({ bookmarks });
  } catch (error) {
    console.error("Get bookmarks error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
