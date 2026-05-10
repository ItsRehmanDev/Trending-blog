import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import Notification from "@/models/Notification";
import mongoose from "mongoose";

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { targetUserId } = await request.json();
    if (!targetUserId || !mongoose.Types.ObjectId.isValid(targetUserId)) {
      return NextResponse.json({ error: "Invalid target user" }, { status: 400 });
    }
    if (targetUserId === session.user.id) {
      return NextResponse.json({ error: "Cannot follow yourself" }, { status: 400 });
    }

    await connectDB();

    const me = await User.findById(session.user.id);
    const target = await User.findById(targetUserId);
    if (!me || !target) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const alreadyFollowing = me.following?.some(
      (id: any) => id.toString() === targetUserId
    );

    if (alreadyFollowing) {
      me.following = me.following!.filter((id: any) => id.toString() !== targetUserId);
      target.followers = target.followers!.filter(
        (id: any) => id.toString() !== session.user.id
      );
      await me.save();
      await target.save();
      return NextResponse.json({ following: false });
    }

    me.following = [...(me.following || []), new mongoose.Types.ObjectId(targetUserId)];
    target.followers = [...(target.followers || []), new mongoose.Types.ObjectId(me._id)];
    await me.save();
    await target.save();

    await Notification.create({
      recipient: targetUserId,
      sender: session.user.id,
      type: "new_follower",
      message: `${me.username} started following you`,
      read: false,
    });

    return NextResponse.json({ following: true });
  } catch (error) {
    console.error("Follow error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
