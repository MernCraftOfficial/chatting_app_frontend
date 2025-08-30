import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { env } from "process";
import { jwtVerify } from "jose";
// Middleware function
export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token"); // Replace with your token logic
  const { pathname } = request.nextUrl;
  const authRoutes = [
    "/auth/signin",
    "/auth/signup",
    "/auth/verify-otp",
    "/auth/reset-password",
    "/auth/forgot-password",
  ];

  console.log(pathname, authRoutes, token, env.JWT_AUTH_SECRET);

  if (token) {
    try {
      const { payload } = await jwtVerify(
        token?.value,
        new TextEncoder().encode(process.env.JWT_AUTH_SECRET)
      );

      if (!payload) {
        const res = NextResponse.redirect(new URL("/auth/signin", request.url));
        res.cookies.delete("token");
        return;
      }

      if (authRoutes.includes(pathname)) {
        return NextResponse.redirect(new URL("/uchat", request.url));
      }
    } catch (error: any) {
      const res = NextResponse.redirect(new URL("/auth/signin", request.url));
      res.cookies.delete("token");
      return res;
    }
  }

  // Check if the user is trying to access a protected route
  if (!token?.value && env.APP_ENV != "dev" && !authRoutes.includes(pathname)) {
    // If not authenticated, redirect to login page
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Define the paths to which the middleware applies
export const config = {
  matcher: ["/uchat/:path*", "/dashboard/:path*", "/auth/:path*"],
};
