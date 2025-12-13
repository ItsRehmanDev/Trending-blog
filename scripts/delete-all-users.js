// Script to delete all users from the database
const mongoose = require("mongoose");
require("dotenv").config({ path: ".env.local" });

async function deleteAllUsers() {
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

    // Count users before deletion
    const countBefore = await User.countDocuments();
    console.log(`📊 Users before deletion: ${countBefore}`);

    if (countBefore === 0) {
      console.log("ℹ️ No users to delete");
      await mongoose.connection.close();
      process.exit(0);
    }

    // Delete all users
    const result = await User.deleteMany({});
    console.log(`\n🗑️  Deleted ${result.deletedCount} users`);

    // Verify deletion
    const countAfter = await User.countDocuments();
    console.log(`📊 Users after deletion: ${countAfter}\n`);

    console.log("✅ All users deleted successfully!");
  } catch (error) {
    console.error("\n❌ Error:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Connection closed");
    process.exit(0);
  }
}

// Run the script
deleteAllUsers();
