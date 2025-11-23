import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { verifyToken } from "./utils";

export interface AuthRequest extends NextRequest {
  userId?: string;
}

export const authMiddleware = async (request: NextRequest) => {
  try {
    // Try NextAuth token first (for session-based auth)
    const token = await getToken({
      req: request as any,
      secret: process.env.NEXTAUTH_SECRET,
    });

    console.log("Auth middleware - token:", token ? "Found" : "Not found");

    if (token?.id) {
      console.log("Auth middleware - User ID:", token.id);
      return token.id as string;
    }

    // Fallback to Bearer token (for API auth)
    const bearerToken = request.headers
      .get("authorization")
      ?.replace("Bearer ", "");

    if (bearerToken) {
      const decoded = verifyToken(bearerToken);
      if (decoded?.userId) {
        return decoded.userId;
      }
    }

    console.log("Auth middleware - No valid token found");
    return NextResponse.json(
      { error: "Unauthorized - Please login" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Auth middleware error:", error);
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
};

export const adminMiddleware = async (request: NextRequest, userId: string) => {
  // Check if user is admin
  // This would typically involve a database query
  return true; // Simplified for this example
};
