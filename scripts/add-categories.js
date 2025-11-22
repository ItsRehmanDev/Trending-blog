// Script to add initial categories to MongoDB
// Run this with: node scripts/add-categories.js

const mongoose = require("mongoose");

// Load environment variables manually
const MONGODB_URI =
  "mongodb+srv://itsrehmandev1_db_user:ABDUL1234@trending-blog.joq6ay5.mongodb.net/?appName=TRENDING-BLOG";

const categorySchema = new mongoose.Schema(
  {
    name: String,
    slug: String,
    description: String,
    color: String,
    icon: String,
    postCount: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Category =
  mongoose.models.Category || mongoose.model("Category", categorySchema);

const categories = [
  {
    name: "Technology",
    slug: "technology",
    description: "Latest tech news, tutorials, and innovations",
    color: "#778873",
    icon: "FaLaptopCode",
  },
  {
    name: "Design",
    slug: "design",
    description: "UI/UX design, graphics, and creative inspiration",
    color: "#A1BC98",
    icon: "FaPalette",
  },
  {
    name: "Development",
    slug: "development",
    description: "Web development, coding tips, and best practices",
    color: "#D2DCB6",
    icon: "FaCode",
  },
  {
    name: "Memes",
    slug: "memes",
    description: "Funny memes, humor, and entertainment",
    color: "#FFD700",
    icon: "FaLaughSquint",
  },
  {
    name: "Islamic",
    slug: "islamic",
    description: "Islamic teachings, Quran, Hadith, and spiritual content",
    color: "#2E8B57",
    icon: "FaMosque",
  },
  {
    name: "Poetry",
    slug: "poetry",
    description: "Beautiful poetry, shayari, and verses",
    color: "#9370DB",
    icon: "FaFeatherAlt",
  },
];

async function addCategories() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB");

    console.log("\n📝 Adding categories...");

    for (const category of categories) {
      const existing = await Category.findOne({ slug: category.slug });

      if (existing) {
        console.log(`⏭️  Category "${category.name}" already exists`);
      } else {
        await Category.create(category);
        console.log(`✅ Added category: ${category.name}`);
      }
    }

    console.log("\n🎉 All categories added successfully!");
    console.log("\n📊 Total categories in database:");
    const allCategories = await Category.find().sort({ name: 1 });
    allCategories.forEach((cat, index) => {
      console.log(`${index + 1}. ${cat.name} (${cat.slug}) - ${cat.color}`);
    });

    await mongoose.connection.close();
    console.log("\n✅ Database connection closed");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

addCategories();
