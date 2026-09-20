import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

/** Read a named cookie from a NextRequest by key name from our cookie config. */
function getCookie(
  request: NextRequest,
  cookieName: string,
): string | undefined {
  return request.cookies.get(cookieName)?.value;
}

// ─── Cookie key mapping (reads from env so renames are one-line config) ──────
const COOKIE_KEYS = JSON.parse(
  process.env.NEXT_PUBLIC_COOKIE_KEYS ??
    '{"jwt_token":"auth_token","crypto_token":"crypto_token","otp_verified":"otp_verified"}',
);
const AUTH_TOKEN_COOKIE = COOKIE_KEYS.jwt_token ?? "auth_token";
const CRYPTO_TOKEN_COOKIE = COOKIE_KEYS.crypto_token ?? "crypto_token";
const OTP_VERIFIED_COOKIE = COOKIE_KEYS.otp_verified ?? "otp_verified";
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_AUTH_SECRET ?? "");
const IS_PROD = process.env.NEXT_PUBLIC_APP_ENV === "prod";

// ─── Middleware ───────────────────────────────────────────────────────────────
export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = getCookie(request, AUTH_TOKEN_COOKIE);
  const cryptoToken = getCookie(request, CRYPTO_TOKEN_COOKIE);
  const otpVerified = getCookie(request, OTP_VERIFIED_COOKIE);

  // ════════════════════════════════════════════════════════════════════════════
  // 1. Authenticated user — verify JWT and route to /uchat if needed
  // ════════════════════════════════════════════════════════════════════════════
  if (IS_PROD && authToken) {
    try {
      const { payload } = await jwtVerify(authToken, JWT_SECRET);

      if (!payload) {
        return clearAllAndRedirect(request, "/uauth/signin");
      }

      // Already authenticated and on a protected page — no redirect needed
      if (
        pathname.startsWith("/uchat") ||
        pathname.startsWith("/useller") ||
        pathname.startsWith("/uadmin") ||
        pathname.startsWith("/usuperadmin") ||
        pathname.startsWith("/ucustomer")
      ) {
        return NextResponse.next();
      }

      // Authenticated user asking for an auth page — send them home
      if (pathname.startsWith("/auth")) {
        return NextResponse.redirect(new URL("/ustorefront", request.url));
      }

      // Authenticated user on the root — send to dashboard
      return NextResponse.redirect(new URL("/ustorefront", request.url));
    } catch {
      return clearAllAndRedirect(request, "/uauth/signin");
    }
  }

  // ════════════════════════════════════════════════════════════════════════════
  // 2. OTP / password-reset / account-verification guard (cryptoTokens + otp_verified)
  // ════════════════════════════════════════════════════════════════════════════
  if (IS_PROD) {
    const needsCryptoToken =
      pathname.includes("verify-otp") ||
      pathname.includes("reset-password") ||
      pathname.includes("verify-account");

    const hasValidCryptoFlow =
      cryptoToken &&
      otpVerified === "true" &&
      (pathname.includes("reset-password") ||
        pathname.includes("verify-account"));

    if (needsCryptoToken && !hasValidCryptoFlow) {
      // Also: if user is already on verify-otp but OTP already verified → redirect
      if (pathname.includes("verify-otp") && otpVerified === "true") {
        return NextResponse.redirect(new URL("/uauth/signin", request.url));
      }
    }
  }

  // ════════════════════════════════════════════════════════════════════════════
  // 3. Unauthenticated user trying to access a protected route → /uauth/signin
  // ════════════════════════════════════════════════════════════════════════════
  if (IS_PROD && !authToken && !pathname.startsWith("/uauth")) {
    return NextResponse.redirect(new URL("/uauth/signin", request.url));
  }

  // ════════════════════════════════════════════════════════════════════════════
  // 4. Allow request through
  // ════════════════════════════════════════════════════════════════════════════
  return NextResponse.next();
}

/**
 * Build a response that clears all configured auth cookies then redirects.
 */
function clearAllAndRedirect(request: NextRequest, to: string): NextResponse {
  const res = NextResponse.redirect(new URL(to, request.url));
  (Object.values(COOKIE_KEYS) as string[]).forEach((name) =>
    res.cookies.delete(name),
  );
  return res;
}

// ─── Matcher ──────────────────────────────────────────────────────────────────
export const config = {
  matcher: [
    "/",
    "/uchat/:path*",
    "/useller/:path*",
    "/uadmin/:path*",
    "/usuperadmin/:path*",
    "/ucustomer/:path*",
    "/uauth/:path*",
  ],
};
