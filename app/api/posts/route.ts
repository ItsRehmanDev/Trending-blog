import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Category from "@/models/Category";
import User from "@/models/User";
import mongoose from "mongoose";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
  calculateReadingTime,
  generateSlug,
  generateExcerpt,
  extractKeywords,
  generateAISummary,
  sanitizeInput,
  escapeRegex,
} from "@/lib/utils";
import { cache, getCacheKey } from "@/lib/cache";
import { z } from "zod";

// Zod schema for input validation
// Data ki durustagi check karne ke liye schema define karein
const PostSchema = z.object({
  title: z.string().min(5, "Title (Unwaan) must be at least 5 characters"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  thumbnail: z.string().url("Valid image URL is required"),
  summary: z.string().min(30, "Summary must be at least 30 characters"),
  story_version: z
    .string()
    .min(30, "Story version must be at least 30 characters"),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional(),
  metaDescription: z.string().max(160).optional(),
  status: z.enum(["pending", "approved", "rejected"]).default("pending"),
  scheduledFor: z.string().optional(),
  featured: z.boolean().default(false),
});

// Posts fetch karne ke liye GET route
// Pagination, filtering aur sorting handle karta hai
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    const sessionUserId = session?.user?.id;
    const sessionRole = (session?.user as any)?.role;

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(searchParams.get("limit") || "12")),
    );
    const category = searchParams.get("category");
    const tag = searchParams.get("tag");
    const status = searchParams.get("status") || "approved";
    const featured = searchParams.get("featured");
    const search = searchParams.get("search");
    const author = searchParams.get("author");

    // Generate cache key for approved posts (cacheable)
    const isCacheable =
      status === "approved" &&
      !search &&
      !author &&
      !featured &&
      sessionRole !== "admin";
    const cacheKey = isCacheable
      ? getCacheKey("posts", {
          page,
          limit,
          category: category || "all",
          tag: tag || "none",
        })
      : null;

    // Check cache for approved posts
    if (cacheKey) {
      const cached = cache.get(cacheKey);
      if (cached) {
        return NextResponse.json(cached);
      }
    }

    const query: any = {};

    // Enforce moderation visibility rules
    if (status === "approved") {
      query.status = "approved";
    } else if (status === "all") {
      if (sessionRole !== "admin") {
        query.status = "approved";
      }
    } else if (status === "pending" || status === "rejected") {
      if (sessionRole === "admin") {
        query.status = status;
      } else if (sessionUserId) {
        query.status = status;
        query.author = sessionUserId;
      } else {
        query.status = "approved";
      }
    } else {
      query.status = "approved";
    }

    if (category) {
      // allow slug or id
      if (mongoose.Types.ObjectId.isValid(category)) {
        query.category = category;
      } else {
        const foundCategory = await Category.findOne({ slug: category }).select(
          "_id",
        );
        if (foundCategory) query.category = foundCategory._id;
      }
    }

    if (tag) {
      query.tags = tag;
    }

    if (featured) {
      query.featured = true;
    }

    if (search) {
      // Escape search to prevent NoSQL Injection / ReDoS
      const sanitizedSearch = escapeRegex(sanitizeInput(search));
      const authorIds: mongoose.Types.ObjectId[] = [];
      if (author) {
        // Escape author parameter to prevent NoSQL Injection / ReDoS
        const safeAuthor = escapeRegex(author);
        const authorMatches = await User.find({
          username: { $regex: safeAuthor, $options: "i" },
        }).select("_id");
        authorIds.push(...authorMatches.map((u) => u._id));
      }

      query.$or = [
        { title: { $regex: sanitizedSearch, $options: "i" } },
        { content: { $regex: sanitizedSearch, $options: "i" } },
        { summary: { $regex: sanitizedSearch, $options: "i" } },
        { story_version: { $regex: sanitizedSearch, $options: "i" } },
        { metaKeywords: { $regex: sanitizedSearch, $options: "i" } },
      ];

      if (authorIds.length) {
        query.$or.push({ author: { $in: authorIds } });
      }
    }

    const skip = (page - 1) * limit;

    // Optimized query - select only needed fields
    const posts = await Post.find(query)
      .populate("author", "username avatar")
      .populate("category", "name slug color")
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-content -story_version -seo")
      .lean() // Return plain JS objects for better performance
      .maxTimeMS(5000); // Timeout after 5 seconds

    const total = await Post.countDocuments(query).maxTimeMS(3000);

    const result = {
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };

    // Cache approved posts
    if (cacheKey) {
      cache.set(cacheKey, result, 300); // Cache for 5 minutes
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Get posts error:", error);

    // Development mode check
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "⚠️ Using mock data - database not connected or error occurred",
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
      { status: 500 },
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
        { status: 401 },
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
          validationResult.error.errors,
        );
      return NextResponse.json(
        { error: "Invalid data", details: validationResult.error.errors },
        { status: 400 },
      );
    }

    const {
      title,
      content,
      thumbnail,
      summary,
      story_version,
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
          existingPost._id,
        );
      return NextResponse.json(
        { error: "Post with this title already exists (Duplicate slug)" },
        { status: 400 },
      );
    }

    // Create post in database
    const post = await Post.create({
      title,
      slug,
      content,
      excerpt,
      summary,
      story_version,
      thumbnail,
      thumbnail_url: thumbnail,
      author: userId,
      category,
      tags: tags || [],
      metaDescription: metaDescription || excerpt,
      metaKeywords: keywords,
      status: status || "pending",
      scheduledFor: scheduledFor ? new Date(scheduledFor as any) : null,
      readingTime,
      aiSummary,
      featured: featured || false,
      publishedAt: status === "approved" ? new Date() : null,
      seo: {
        title,
        description: metaDescription || excerpt,
        keywords,
        ogImage: thumbnail,
      },
    });

    // Category count update karo
    await Category.findByIdAndUpdate(category, {
      $inc: { postCount: 1 },
    });

    // Invalidate cache for this category
    cache.invalidatePattern("posts");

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
      { status: 500 },
    );
  }
}
