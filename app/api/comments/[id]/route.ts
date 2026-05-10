import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Comment from "@/models/Comment";
import mongoose from "mongoose";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid comment id" }, { status: 400 });
    }

    await connectDB();
    const comment = await Comment.findById(id);
    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    const payload = await request.json();
    const action = payload.action as string | undefined;
    const userId = session.user.id;

    if (action === "like") {
      const alreadyLiked = comment.likedBy?.some(
        (uid: any) => uid.toString() === userId
      );
      if (alreadyLiked) {
        comment.likedBy = comment.likedBy?.filter(
          (uid: any) => uid.toString() !== userId
        );
        comment.reactions.like = Math.max(0, (comment.reactions.like || 1) - 1);
      } else {
        comment.likedBy = [...(comment.likedBy || []), new mongoose.Types.ObjectId(userId)];
        comment.reactions.like = (comment.reactions.like || 0) + 1;
      }
      await comment.save();
      return NextResponse.json({ liked: !alreadyLiked, comment });
    }

    if (action === "report") {
      const reason = payload.reason || "Inappropriate";
      comment.reports = comment.reports || [];
      comment.reports.push({ user: new mongoose.Types.ObjectId(userId), reason });
      await comment.save();
      return NextResponse.json({ reported: true });
    }

    // Edit comment
    if (comment.author.toString() !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    comment.content = payload.content || comment.content;
    comment.isEdited = true;
    await comment.save();

    return NextResponse.json(comment);
  } catch (error) {
    console.error("Update comment error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid comment id" }, { status: 400 });
    }

    await connectDB();
    const comment = await Comment.findById(id);
    if (!comment) {
      return NextResponse.json({ error: "Comment not found" }, { status: 404 });
    }

    const isOwner = comment.author.toString() === session.user.id;
    const isAdmin = (session.user as any).role === "admin";
    if (!isOwner && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await Comment.findByIdAndDelete(id);
    const Post = (await import("@/models/Post")).default;
    await Post.findByIdAndUpdate(comment.post, {
      $inc: { comments_count: -1 },
    });
    return NextResponse.json({ message: "Comment deleted" });
  } catch (error) {
    console.error("Delete comment error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
