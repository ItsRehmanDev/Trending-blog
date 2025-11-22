import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/nextgen-blogger";

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
    };

    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongoose) => {
        console.log("✅ MongoDB connected successfully");
        return mongoose;
      })
      .catch((error) => {
        console.error("❌ MongoDB connection error:", error.message);
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e: any) {
    cached.promise = null;
    console.error("❌ Failed to connect to MongoDB:", e.message);

    // Provide helpful error message
    if (e.message.includes("ENOTFOUND")) {
      throw new Error(
        "Database connection failed. Please check your MongoDB URI and password in .env.local file."
      );
    } else if (e.message.includes("authentication failed")) {
      throw new Error(
        "Database authentication failed. Please check your MongoDB username and password."
      );
    } else {
      throw new Error("Database connection failed: " + e.message);
    }
  }

  return cached.conn;
}

export default connectDB;
