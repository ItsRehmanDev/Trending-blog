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
} from "@/lib/utils";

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
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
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
    // Return mock data if MongoDB is not available
    const mockPosts = [
      {
        _id: "1",
        title: "Getting Started with Next.js 15",
        slug: "getting-started-nextjs-15",
        excerpt:
          "Learn the fundamentals of Next.js 15 and build modern web applications with ease.",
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
      {
        _id: "2",
        title: "Modern UI Design Principles",
        slug: "modern-ui-design-principles",
        excerpt:
          "Explore the latest trends in UI design and create stunning user interfaces.",
        thumbnail:
          "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
        category: {
          _id: "2",
          name: "Design",
          slug: "design",
          color: "#A1BC98",
        },
        author: {
          _id: "1",
          username: "Admin",
          avatar: "https://i.pravatar.cc/150?img=1",
        },
        readingTime: 7,
        views: 180,
        likes: 32,
        publishedAt: new Date().toISOString(),
        featured: true,
      },
      {
        _id: "3",
        title: "AI-Powered Development Tools",
        slug: "ai-powered-development-tools",
        excerpt:
          "Discover how AI is revolutionizing the way we write and optimize code.",
        thumbnail:
          "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
        category: {
          _id: "4",
          name: "AI & ML",
          slug: "ai-ml",
          color: "#F1F3E0",
        },
        author: {
          _id: "1",
          username: "Admin",
          avatar: "https://i.pravatar.cc/150?img=1",
        },
        readingTime: 6,
        views: 320,
        likes: 58,
        publishedAt: new Date().toISOString(),
        featured: false,
      },
    ];
    return NextResponse.json({
      posts: mockPosts,
      pagination: { page: 1, limit: 12, total: 3, pages: 1 },
    });
  }
}

export async function POST(request: NextRequest) {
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
    } = data;

    if (!title || !content || !thumbnail || !category) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const slug = generateSlug(title);
    const excerpt = generateExcerpt(content);
    const readingTime = calculateReadingTime(content);
    const keywords = extractKeywords(content);
    const aiSummary = generateAISummary(content);

    const existingPost = await Post.findOne({ slug });
    if (existingPost) {
      return NextResponse.json(
        { error: "Post with this slug already exists" },
        { status: 400 }
      );
    }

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
      scheduledFor: scheduledFor || null,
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
    });

    await Category.findByIdAndUpdate(category, {
      $inc: { postCount: 1 },
    });

    const populatedPost = await Post.findById(post._id)
      .populate("author", "username avatar")
      .populate("category", "name slug color");

    return NextResponse.json(populatedPost, { status: 201 });
  } catch (error) {
    console.error("Create post error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json(
      { error: errorMessage, details: String(error) },
      { status: 500 }
    );
  }
}
