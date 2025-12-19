import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sanitizeInput } from "@/lib/utils";

// User profile update karne ke liye PUT request
// Sirf logged-in user apna profile update kar sakta hai
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Unauthorized - Please login" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    await connectDB();

    const data = await request.json();
    const { avatar, bio, username } = data;

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Username change handle karo
    // Pehle check karo ke username available hai ya nahi
    if (username && username !== user.username) {
      // Validate username format
      if (username.length < 3 || username.length > 30) {
        return NextResponse.json(
          { error: "Username must be between 3 and 30 characters" },
          { status: 400 }
        );
      }

      const usernameRegex = /^[a-zA-Z0-9_-]+$/;
      if (!usernameRegex.test(username)) {
        return NextResponse.json(
          {
            error:
              "Username can only contain letters, numbers, underscores and hyphens",
          },
          { status: 400 }
        );
      }

      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return NextResponse.json(
          { error: "Username already taken" },
          { status: 400 }
        );
      }
      user.username = username;
    }

    if (avatar) {
      // Basic URL validation
      if (!avatar.startsWith("http")) {
        return NextResponse.json(
          { error: "Invalid avatar URL" },
          { status: 400 }
        );
      }
      user.avatar = avatar;
    }

    // Bio ko sanitize karo XSS se bachne ke liye
    if (bio !== undefined) {
      if (bio.length > 500) {
        return NextResponse.json(
          { error: "Bio too long (max 500 chars)" },
          { status: 400 }
        );
      }
      user.bio = sanitizeInput(bio);
    }

    await user.save();

    return NextResponse.json({
      message: "Profile updated successfully",
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);

    // Detailed error only in development
    const errorDetails =
      process.env.NODE_ENV === "development" ? { details: String(error) } : {};

    return NextResponse.json(
      { error: "Failed to update profile", ...errorDetails },
      { status: 500 }
    );
  }
}
