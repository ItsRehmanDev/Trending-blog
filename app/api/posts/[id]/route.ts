import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Analytics from "@/models/Analytics";
import Like from "@/models/Like";
import Comment from "@/models/Comment";
import mongoose from "mongoose";

// Mock data for development
const mockPosts = [
  {
    _id: "1",
    title: "Getting Started with Next.js 15",
    slug: "getting-started-nextjs-15",
    excerpt:
      "Explore the latest features in Next.js 15 and build modern web applications.",
    content:
      "# Getting Started with Next.js 15\n\nNext.js 15 brings powerful new features...\n\n## What's New\n- Improved Server Components\n- Enhanced App Router\n- Better Performance",
    thumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
    author: {
      _id: "author1",
      username: "nextjs_guru",
      avatar:
        "https://ui-avatars.com/api/?name=Next+Guru&background=778873&color=fff",
      bio: "Next.js Expert & Web Developer",
    },
    category: {
      _id: "cat1",
      name: "Technology",
      slug: "technology",
      color: "#778873",
      icon: "💻",
    },
    tags: ["Next.js", "React", "Web Development"],
    views: 1234,
    likes: 89,
    readTime: 8,
    difficulty: "intermediate",
    tableOfContents: [],
    seo: {
      metaTitle: "Getting Started with Next.js 15 - Complete Guide",
      metaDescription: "Learn Next.js 15 features and build modern web apps",
      keywords: ["Next.js", "React", "Tutorial"],
    },
    published: true,
    featured: true,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
];

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const session = await getServerSession(authOptions);
    const sessionUserId = session?.user?.id;
    const sessionRole = (session?.user as any)?.role;

    await connectDB();

    // Check if id is a valid MongoDB ObjectId
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    let post;
    if (isObjectId) {
      // Find by ID
      post = await Post.findById(id)
        .populate("author", "username avatar bio")
        .populate("category", "name slug color icon");
    } else {
      // Find by slug
      post = await Post.findOne({ slug: id })
        .populate("author", "username avatar bio")
        .populate("category", "name slug color icon");
    }

    if (!post) {
      // Return mock data if post not found
      const mockPost = mockPosts.find((p) => p.slug === id);
      if (mockPost) {
        return NextResponse.json(mockPost);
      }
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const isOwner = sessionUserId && post.author?.toString?.() === sessionUserId;
    const isAdmin = sessionRole === "admin";

    if (post.status !== "approved" && !isOwner && !isAdmin) {
      return NextResponse.json(
        { error: "Post awaiting moderation" },
        { status: 403 }
      );
    }

    // Increment views
    post.views += 1;
    await post.save();

    // Update analytics
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await Analytics.findOneAndUpdate(
      { post: post._id, date: today },
      {
        $inc: { views: 1, uniqueViews: 1 },
      },
      { upsert: true }
    );

    return NextResponse.json(post);
  } catch (error) {
    console.error("Get post error:", error);
    // Return mock data on database error
    const mockPost = mockPosts.find((p) => p.slug === id);
    if (mockPost) {
      return NextResponse.json(mockPost);
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;
    const data = await request.json();
    const userId = (session.user as any).id;
    const userRole = (session.user as any).role;

    // Check if id is a valid MongoDB ObjectId
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    let post;
    if (isObjectId) {
      post = await Post.findById(id);
    } else {
      post = await Post.findOne({ slug: id });
    }

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Authorization check
    if (userRole !== "admin" && post.author.toString() !== userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Update the post
    // Note: We should ideally validate 'data' here too, but for now relying on Mongoose schema validation for type safety

    // 🛡️ Sentinel: Fix Mass Assignment vulnerability
    // Whitelist allowed fields to prevent modification of sensitive data (views, likes, author, etc.)
    const updateData: any = {
      title: data.title,
      slug: data.slug,
      content: data.content,
      excerpt: data.excerpt,
      summary: data.summary,
      story_version: data.story_version,
      thumbnail_url: data.thumbnail_url,
      category: data.category,
      tags: data.tags,
      metaDescription: data.metaDescription,
      metaKeywords: data.metaKeywords,
      readingTime: data.readingTime,
      seo: data.seo,
      updatedAt: new Date(),
    };

    // Remove undefined fields so they aren't overridden with undefined
    Object.keys(updateData).forEach(
      (key) => updateData[key] === undefined && delete updateData[key]
    );

    // Only admins can modify sensitive fields like status, featured, and rejection_reason
    if (userRole === "admin") {
      if (data.status !== undefined) updateData.status = data.status;
      if (data.featured !== undefined) updateData.featured = data.featured;
      if (data.rejection_reason !== undefined) updateData.rejection_reason = data.rejection_reason;
    }

    if (isObjectId) {
      post = await Post.findByIdAndUpdate(
        id,
        { $set: updateData },
        { new: true }
      )
        .populate("author", "username avatar")
        .populate("category", "name slug color");
    } else {
      post = await Post.findOneAndUpdate(
        { slug: id },
        { $set: updateData },
        { new: true }
      )
        .populate("author", "username avatar")
        .populate("category", "name slug color");
    }

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(post);
  } catch (error) {
    console.error("Update post error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { id } = await params;

    // Check if id is a valid MongoDB ObjectId
    const isObjectId = mongoose.Types.ObjectId.isValid(id);

    let post;
    if (isObjectId) {
      post = await Post.findById(id);
    } else {
      post = await Post.findOne({ slug: id });
    }

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const userId = (session.user as any).id;
    const userRole = (session.user as any).role;

    // Only admin or post author can delete
    if (userRole !== "admin" && post.author.toString() !== userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Delete associated likes and comments
    await Like.deleteMany({ post: post._id });
    await Comment.deleteMany({ post: post._id });

    if (isObjectId) {
      await Post.findByIdAndDelete(id);
    } else {
      await Post.findOneAndDelete({ slug: id });
    }

    return NextResponse.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Delete post error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
