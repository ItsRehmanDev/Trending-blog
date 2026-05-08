import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Category from "@/models/Category";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  calculateReadingTime,
  generateSlug,
  generateExcerpt,
  extractKeywords,
  generateAISummary,
  sanitizeInput,
} from "@/lib/utils";
import { z } from "zod";

// Zod schema for input validation
// Data ki durustagi check karne ke liye schema define karein
const PostSchema = z.object({
  title: z.string().min(5, "Title (Unwaan) must be at least 5 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  thumbnail: z.string().url("Valid image URL is required"),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional(),
  metaDescription: z.string().max(160).optional(),
  status: z.enum(["draft", "published", "scheduled"]).default("draft"),
  scheduledFor: z.string().optional(),
  featured: z.boolean().default(false),
});

// Posts fetch karne ke liye GET route
// Pagination, filtering aur sorting handle karta hai
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const tag = searchParams.get("tag");
    const status = searchParams.get("status") || "published";
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");

    const query: any = { status };

    // Only show approved posts to public, show all to admin
    if (status === "published") {
      query.approved = true;
    } else {
      // Security fix: Enforce authorization for non-published posts
      const session = await getServerSession(authOptions);
      if (!session?.user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }

      const userRole = (session.user as any).role;
      const userId = (session.user as any).id;

      // If user is not an admin, they can only view their own non-published posts
      if (userRole !== "admin") {
        query.author = userId;
      }
    }

    if (category) {
      query.category = category;
    }

    if (tag) {
      query.tags = tag;
    }

    if (featured) {
      query.featured = true;
    }

    if (search) {
      const sanitizedSearch = sanitizeInput(search);
      query.$or = [
        { title: { $regex: sanitizedSearch, $options: "i" } },
        { content: { $regex: sanitizedSearch, $options: "i" } },
        { tags: { $regex: sanitizedSearch, $options: "i" } },
      ];
    }

    const skip = (page - 1) * limit;

    const posts = await Post.find(query)
      .populate("author", "username avatar")
      .populate("category", "name slug color")
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-content");

    const total = await Post.countDocuments(query);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get posts error:", error);

    // Development mode check
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "⚠️ Using mock data - database not connected or error occurred"
      );
      const mockPosts = [
        {
          _id: "1",
          title: "Getting Started with Next.js 15 (Mock)",
          slug: "getting-started-nextjs-15",
          excerpt: "Learn the fundamentals of Next.js 15...",
          thumbnail:
            "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
          category: {
            _id: "1",
            name: "Technology",
            slug: "technology",
            color: "#778873",
          },
          author: {
            _id: "1",
            username: "Admin",
            avatar: "https://i.pravatar.cc/150?img=1",
          },
          readingTime: 5,
          views: 250,
          likes: 45,
          publishedAt: new Date().toISOString(),
          featured: true,
        },
      ];
      return NextResponse.json({
        posts: mockPosts,
        pagination: { page: 1, limit: 12, total: 1, pages: 1 },
      });
    }

    // Production mein generic error return karo
    return NextResponse.json(
      { error: "Failed to fetch posts. Please try again later." },
      { status: 500 }
    );
  }
}

// Naya post create karne ke liye
// Authentication aur validation zaroori hai
export async function POST(request: NextRequest) {
  try {
    // Session check karo (Security)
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

    // Dev logging: print incoming payload and request info
    const isDev = process.env.NODE_ENV === "development";
    if (isDev) {
      try {
        console.log("POST /api/posts payload:", JSON.stringify(data));
      } catch (e) {
        console.log("POST /api/posts payload (unserializable):", data);
      }
    }

    // Validate data using Zod
    const validationResult = PostSchema.safeParse(data);

    if (!validationResult.success) {
      if (isDev)
        console.error(
          "POST /api/posts validation errors:",
          validationResult.error.errors
        );
      return NextResponse.json(
        { error: "Invalid data", details: validationResult.error.errors },
        { status: 400 }
      );
    }

    const {
      title,
      content,
      thumbnail,
      category,
      tags,
      metaDescription,
      status,
      scheduledFor,
      featured,
    } = validationResult.data;

    const slug = generateSlug(title);
    const excerpt = generateExcerpt(content);
    const readingTime = calculateReadingTime(content);
    const keywords = extractKeywords(content);
    const aiSummary = generateAISummary(content);

    // Duplicate slug check
    const existingPost = await Post.findOne({ slug });
    if (existingPost) {
      if (isDev)
        console.warn(
          "Duplicate slug prevented post creation:",
          slug,
          "existingPostId:",
          existingPost._id
        );
      return NextResponse.json(
        { error: "Post with this title already exists (Duplicate slug)" },
        { status: 400 }
      );
    }

    // Create post in database
    const post = await Post.create({
      title,
      slug,
      content,
      excerpt,
      thumbnail,
      author: userId,
      category,
      tags: tags || [],
      metaDescription: metaDescription || excerpt,
      metaKeywords: keywords,
      status: status || "draft",
      scheduledFor: scheduledFor ? new Date(scheduledFor as any) : null,
      readingTime,
      aiSummary,
      featured: featured || false,
      publishedAt: status === "published" ? new Date() : null,
      seo: {
        title,
        description: metaDescription || excerpt,
        keywords,
        ogImage: thumbnail,
      },
      approved: false, // Default not approved
    });

    // Category count update karo
    await Category.findByIdAndUpdate(category, {
      $inc: { postCount: 1 },
    });

    const populatedPost = await Post.findById(post._id)
      .populate("author", "username avatar")
      .populate("category", "name slug color");

    return NextResponse.json(populatedPost, { status: 201 });
  } catch (error) {
    console.error("Create post error:", error);

    // Detailed error only in development
    const errorDetails =
      process.env.NODE_ENV === "development" ? { details: String(error) } : {};

    return NextResponse.json(
      { error: "Failed to create post.", ...errorDetails },
      { status: 500 }
    );
  }
}
