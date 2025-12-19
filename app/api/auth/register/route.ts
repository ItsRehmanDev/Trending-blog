import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";
import { hashPassword, generateToken, isStrongPassword } from "@/lib/utils";

// Email validation regex
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME_REGEX = /^[a-zA-Z0-9_-]+$/;

// Yeh function naye user ko register karta hai
// User se username, email aur password leta hai
export async function POST(request: NextRequest) {
  try {
    const { username, email, password } = await request.json();

    // Pehle check karo ke saare zaroori fields hain ya nahi
    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Validate username format
    if (!USERNAME_REGEX.test(username)) {
      return NextResponse.json(
        {
          error:
            "Username can only contain letters, numbers, underscores, and hyphens",
        },
        { status: 400 }
      );
    }

    // Username ki length check karo (3 se 30 characters)
    if (username.length < 3 || username.length > 30) {
      return NextResponse.json(
        { error: "Username must be between 3 and 30 characters" },
        { status: 400 }
      );
    }

    // Password ki strength check karo (8+ characters, uppercase, lowercase, number)
    const passwordValidation = isStrongPassword(password);
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { error: passwordValidation.message },
        { status: 400 }
      );
    }

    // Database se connect karo
    // Agar connection fail ho toh error message dikhao
    try {
      await connectDB();
    } catch (dbError: any) {
      console.error("❌ Database connection failed:", dbError.message);
      return NextResponse.json(
        {
          error:
            "Database connection failed. Please check your .env.local file and ensure MongoDB password is correct.",
          details: dbError.message,
        },
        { status: 500 }
      );
    }

    // Check karo ke yeh email ya username pehle se registered toh nahi
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      if (existingUser.email === email) {
        return NextResponse.json(
          { error: "Email already registered" },
          { status: 400 }
        );
      }
      return NextResponse.json(
        { error: "Username already taken" },
        { status: 400 }
      );
    }

    // Password ko hash karo security ke liye
    // Phir database mein naya user create karo
    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      role: "user",
    });

    console.log("✅ User created successfully:", username);

    const token = generateToken(user._id.toString());

    return NextResponse.json(
      {
        token,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("❌ Register error:", error);

    // Production mein detailed errors security risk hain
    // Sirf development mode mein details dikhayen
    const errorDetails =
      process.env.NODE_ENV === "development" ? { details: error.message } : {};

    return NextResponse.json(
      {
        error: "Registration failed. Please try again.",
        ...errorDetails,
      },
      { status: 500 }
    );
  }
}
