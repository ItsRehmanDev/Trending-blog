import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

// Yeh route file upload handle karta hai
// File ko cloud storage mein upload karke URL return karta hai
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File;

    // Check karo ke file upload hui hai ya nahi
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Basic validation
    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image uploads are allowed" },
        { status: 400 }
      );
    }
    const MAX_BYTES = 5 * 1024 * 1024; // 5MB
    if (buffer.length > MAX_BYTES) {
      return NextResponse.json(
        { error: "Image too large (max 5MB)" },
        { status: 400 }
      );
    }

    // Local optimized storage
    const uploadsDir = path.join(process.cwd(), "public", "uploads", "posts");
    await fs.mkdir(uploadsDir, { recursive: true });

    const ext = path.extname(file.name || "").toLowerCase() || ".png";
    const safeExt = [".png", ".jpg", ".jpeg", ".webp", ".gif"].includes(ext)
      ? ext
      : ".png";
    const fileName = `${Date.now()}-${crypto
      .randomBytes(8)
      .toString("hex")}${safeExt}`;
    const filePath = path.join(uploadsDir, fileName);

    await fs.writeFile(filePath, buffer);

    const publicUrl = `/uploads/posts/${fileName}`;

    return NextResponse.json({
      url: publicUrl,
      uploaded: true,
    });
  } catch (error: any) {
    console.error("❌ Upload error:", error);

    // Production mein details mat dikhao security ke liye
    const errorDetails =
      process.env.NODE_ENV === "development" ? { details: error.message } : {};

    return NextResponse.json(
      {
        error: "Upload failed. Please try again.",
        ...errorDetails,
      },
      { status: 500 }
    );
  }
}
