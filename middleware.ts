import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// Define paths that do NOT require authentication
const publicPaths = ["/login", "/register", "/api/auth"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Skip public paths
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check if token exists in cookies
  const token = req.cookies.get("token");

  if (!token) {
    // Redirect to login page if not authenticated
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

// Apply middleware to all routes
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
