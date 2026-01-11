import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
// Middleware function
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const jwtSecret = new TextEncoder().encode(process.env.JWT_AUTH_SECRET ?? "");
  const cookieKeys = JSON.parse(process.env.NEXT_PUBLIC_COOKIE_KEYS ?? "");
  const auth_token = request.cookies.get(cookieKeys?.jwt_token ?? "auth_token");

  const crypto_token = request.cookies.get(
    cookieKeys?.crypto_token ?? "crypto_token"
  );

  console.log("Cookies", request.cookies);
  console.log("CryptoToken: " + crypto_token);
  const otp_verified = request.cookies.get(
    cookieKeys?.otp_verified ?? "otp_verified"
  );

  if (process.env.NEXT_PUBLIC_APP_ENV == "prod" && auth_token) {
    try {
      const { payload } = await jwtVerify(auth_token?.value, jwtSecret);

      if (!payload) {
        console.warn("Authentication Failed1: ", payload);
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
      console.error("Something went wrong: ", error);
      const res = NextResponse.redirect(new URL("/auth/signin", request.url));
      res.cookies.delete("auth_token");
      return res;
    }
  } else {
    console.warn("Authentication Failed2:" + auth_token);
  }

  if (
    process.env.NEXT_PUBLIC_APP_ENV == "prod" &&
    ((!crypto_token?.value &&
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
        otp_verified?.value == "true"))
  ) {
    console.log("verify-otp, reset-password, verfiy-account");
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Check if the user is trying to access a protected route
  if (
    !auth_token?.value &&
    process.env.NEXT_PUBLIC_APP_ENV == "prod" &&
    !pathname.includes("auth")
  ) {
    console.warn("Something is off", auth_token, process.env.APP_ENV, pathname);
    return NextResponse.redirect(new URL("/auth/signin", request.url));
  }

  // Allow the request to proceed
  return NextResponse.next();
}

// Define the paths to which the middleware applies
export const config = {
  matcher: ["/", "/uchat/:path*", "/dashboard/:path*", "/auth/:path*"],
};
