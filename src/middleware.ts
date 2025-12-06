import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { env } from "process";
import { jwtVerify } from "jose";
// Middleware function
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const jwtSecret = new TextEncoder().encode(env.JWT_AUTH_SECRET ?? "");
  const cookieKeys = JSON.parse(env.COOKIE_KEYS ?? "");
  const auth_token = request.cookies.get(cookieKeys?.jwt_token ?? "auth_token");
  const crypto_token = request.cookies.get(
    cookieKeys?.crypto_token ?? "crypto_token"
  );
  const otp_verified = request.cookies.get(
    cookieKeys?.otp_verified ?? "otp_verified"
  );

  if (auth_token) {
    try {
      const { payload } = await jwtVerify(auth_token?.value, jwtSecret);

      if (!payload) {
        const res = NextResponse.redirect(new URL("/auth/signin", request.url));
        request.cookies.getAll().forEach((cookie) => {
          res.cookies.delete(cookie.name);
        });
        return;
      }

      if (!pathname.includes("uchat")) {
        return NextResponse.redirect(new URL("/uchat", request.url));
      }
    } catch (error: any) {
      const res = NextResponse.redirect(new URL("/auth/signin", request.url));
      res.cookies.delete("auth_token");
      return res;
    }
  }

  if (
    (!crypto_token?.value &&
      (pathname.includes("verify-otp") ||
        pathname.includes("reset-password") ||
        pathname.includes("verify-account"))) ||
    (crypto_token?.value &&
      pathname.includes("reset-password") &&
      otp_verified?.value != "true") ||
    (crypto_token?.value &&
      pathname.includes("verify-otp") &&
      otp_verified?.value == "true") ||
    (crypto_token?.value &&
      pathname.includes("verify-account") &&
      otp_verified?.value == "true")
  ) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Check if the user is trying to access a protected route
  if (
    !auth_token?.value &&
    env.APP_ENV != "dev" &&
    !pathname.includes("auth")
  ) {
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Define the paths to which the middleware applies
export const config = {
  matcher: ["/uchat/:path*", "/dashboard/:path*", "/auth/:path*"],
};
