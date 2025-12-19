// Database Connection Test Script
// Is script se database connectivity check kar sakte hain
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Environment variables load karo .env.local se
dotenv.config({ path: ".env.local" });

async function testDatabaseConnection() {
  const MONGODB_URI = process.env.MONGODB_URI;

  console.log("🔍 Testing MongoDB Connection...\n");

  // Pehle check karo variable define hai ya nahi
  if (!MONGODB_URI) {
    console.error("❌ MONGODB_URI not found in .env.local");
    process.exit(1);
  }

  try {
    // Test connection with options
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      minPoolSize: 5,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    await mongoose.connect(MONGODB_URI, opts);

    console.log("✅ Successfully connected to MongoDB!");
    console.log("📊 Connection Details:");
    console.log(`   - Database: ${mongoose.connection.db.databaseName}`);
    console.log(`   - Host: ${mongoose.connection.host}`);
    console.log(
      `   - Ready State: ${mongoose.connection.readyState} (1 = connected)`
    );

    // List collections
    const collections = await mongoose.connection.db
      .listCollections()
      .toArray();
    console.log(`\n📁 Collections (${collections.length}):`);
    collections.forEach((col) => {
      console.log(`   - ${col.name}`);
    });

    // Test a simple query
    console.log("\n🔎 Testing database operations...");
    const testCollection = mongoose.connection.db.collection("users");
    const userCount = await testCollection.countDocuments();
    console.log(`   - Users collection: ${userCount} documents`);

    console.log("\n✅ All database tests passed!");
  } catch (error) {
    console.error("\n❌ Database Connection Failed!");
    console.error("Error:", error.message);

    if (error.message.includes("ENOTFOUND")) {
      console.error("\n💡 Tip: Check your MongoDB URI in .env.local");
    } else if (error.message.includes("authentication failed")) {
      console.error("\n💡 Tip: Check your database username and password");
    } else if (error.message.includes("ETIMEDOUT")) {
      console.error(
        "\n💡 Tip: Check your network connection or firewall settings"
      );
    }
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log("\n🔌 Connection closed");
    process.exit(0);
  }
}

// Run the test
testDatabaseConnection();
