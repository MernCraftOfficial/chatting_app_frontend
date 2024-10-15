import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Middleware function
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token"); // Replace with your token logic

  // Check if the user is trying to access a protected route
  if (!token && request.nextUrl.pathname.startsWith("/uchat")) {
    // If not authenticated, redirect to login page
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Define the paths to which the middleware applies
export const config = {
  matcher: ["/xyz/uchat/:path*"],
};
