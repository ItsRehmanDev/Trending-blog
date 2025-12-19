import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

// Rate limiting store (Memory mein data store karta hai)
// Note: Serverless environment mein yeh har lambda instance ke liye alag hoga
// WARNING: This in-memory store will not work as expected in Vercel/Serverless environments because state is not shared between requests.
// Consider using Redis (e.g., Upstash) for production.
const rateLimit = new Map<string, { count: number; resetTime: number }>();

// Cleanup interval (har 5 minute mein purana data saaf karo)
setInterval(() => {
  const now = Date.now();
  for (const [ip, record] of rateLimit.entries()) {
    if (now > record.resetTime) {
      rateLimit.delete(ip);
    }
  }
}, 5 * 60 * 1000);

// Helper function for rate limiting (Requests control karne ke liye)
function checkRateLimit(
  ip: string,
  limit: number = 100, // Maximum requests
  windowMs: number = 60000 // Time window (1 minute)
): boolean {
  const now = Date.now();
  const record = rateLimit.get(ip);

  // Agar record nahi hai ya time expire ho gaya hai
  if (!record || now > record.resetTime) {
    rateLimit.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  // Agar limit cross ho gayi hai
  if (record.count >= limit) {
    return false;
  }

  // Count increase karo
  record.count++;
  return true;
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Client IP address nikalo rate limiting ke liye
  const ip =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-real-ip") ||
    "unknown";

  // API routes par rate limiting lagao
  // Taake koi spam na kar sake
  if (pathname.startsWith("/api/")) {
    if (!checkRateLimit(ip, 100, 60000)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }
  }

  // Admin routes ko protect karo
  // Sirf admin role walez access kar sakein
  if (pathname.startsWith("/admin")) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token || token.role !== "admin") {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Protected user routes (Dashboard, Settings etc.)
  // Login hona zaroori hai
  if (
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/create-post") ||
    pathname.startsWith("/settings")
  ) {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });

    if (!token) {
      const url = new URL("/login", request.url);
      url.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(url);
    }
  }

  // Security headers set karo response mein
  const response = NextResponse.next();

  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' https: data:; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
  );

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/create-post/:path*",
    "/settings/:path*",
    "/api/:path*",
  ],
};
