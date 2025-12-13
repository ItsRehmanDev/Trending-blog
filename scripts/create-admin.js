// Script to create an admin user
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config({ path: ".env.local" });

async function createAdmin() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI not found in .env.local");
    process.exit(1);
  }

  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ Connected to MongoDB\n");

    // Get the User collection
    const User = mongoose.connection.collection("users");

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: "admin@gmail.com" });

    if (existingAdmin) {
      console.log("⚠️  Admin user already exists!");
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Username: ${existingAdmin.username}`);
      console.log(`   Role: ${existingAdmin.role}\n`);

      // Update password if needed
      const hashedPassword = await bcrypt.hash("12345678", 12);
      await User.updateOne(
        { email: "admin@gmail.com" },
        {
          $set: {
            password: hashedPassword,
            role: "admin",
          },
        }
      );
      console.log("✅ Admin password updated to: 12345678");
    } else {
      // Hash password
      const hashedPassword = await bcrypt.hash("12345678", 12);

      // Create admin user
      const admin = {
        username: "admin",
        email: "admin@gmail.com",
        password: hashedPassword,
        role: "admin",
        avatar: "",
        bio: "Administrator",
        badges: ["Admin"],
        readingStats: {
          totalPosts: 0,
          totalTime: 0,
          averageSpeed: 0,
        },
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await User.insertOne(admin);

      console.log("✅ Admin user created successfully!\n");
      console.log("📧 Email: admin@gmail.com");
      console.log("🔑 Password: 12345678");
      console.log("👤 Username: admin");
      console.log("🛡️  Role: admin\n");
    }

    console.log("✅ Done!");
  } catch (error) {
    console.error("\n❌ Error:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Connection closed");
    process.exit(0);
  }
}

// Run the script
createAdmin();
