import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import env from "./lib/env";

// Middleware function
export function middleware(request: NextRequest) {
  const token = request.cookies.get("token"); // Replace with your token logic
  const { pathname } = request.nextUrl;

  // Check if the user is trying to access a protected route
  if (!token && env.app_env != "dev") {
    // If not authenticated, redirect to login page
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Define the paths to which the middleware applies
export const config = {
  matcher: ["/uchat/:path*", "/dashboard/:path*", "/auth/resetPassword"],
};
