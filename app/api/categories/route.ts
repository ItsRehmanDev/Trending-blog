import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Category from "@/models/Category";
import { generateSlug, sanitizeInput } from "@/lib/utils";
import { cache, withCache } from "@/lib/cache";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  try {
    // Cache categories for 10 minutes (they don't change often)
    const categories = await withCache(
      "categories:all",
      async () => {
        await connectDB();
        return await Category.find().sort({ viewCount: -1, name: 1 }).lean();
      },
      600,
    );

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Get categories error:", error);
    // Return mock data if MongoDB is not available
    const mockCategories = [
      {
        _id: "1",
        name: "Technology",
        slug: "technology",
        color: "#778873",
        icon: "FaLaptop",
        postCount: 5,
        viewCount: 120,
      },
      {
        _id: "2",
        name: "Design",
        slug: "design",
        color: "#A1BC98",
        icon: "FaPalette",
        postCount: 3,
        viewCount: 85,
      },
      {
        _id: "3",
        name: "Development",
        slug: "development",
        color: "#D2DCB6",
        icon: "FaCode",
        postCount: 8,
        viewCount: 200,
      },
      {
        _id: "4",
        name: "AI & ML",
        slug: "ai-ml",
        color: "#F1F3E0",
        icon: "FaBrain",
        postCount: 4,
        viewCount: 150,
      },
    ];
    return NextResponse.json(mockCategories);
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user || (session.user as any).role !== "admin") {
      return NextResponse.json(
        { error: "Unauthorized - Admin access required" },
        { status: 403 },
      );
    }

    await connectDB();
    const { name, description, color, icon } = await request.json();

    if (!name) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const slug = generateSlug(name);

    const existingCategory = await Category.findOne({ slug });
    if (existingCategory) {
      return NextResponse.json(
        { error: "Category already exists" },
        { status: 400 },
      );
    }

    const category = await Category.create({
      name,
      slug,
      description: description || "",
      color: color || "#778873",
      icon: icon || "FaFolder",
    });

    // Invalidate cache
    cache.delete("categories:all");

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
