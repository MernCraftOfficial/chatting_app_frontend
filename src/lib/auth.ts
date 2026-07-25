/**
 * Authentication utilities — JWT signing/verification and secure cookie helpers.
 * Consumed by API route handlers, middleware, and server actions.
 */

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_AUTH_SECRET ?? "");
const JWT_EXPIRY = "7d";

export type GoogleClaims = {
  sub: string; // Google user ID
  email: string;
  name: string;
  picture?: string;
  email_verified?: boolean;
};

export type JWTPayload = GoogleClaims & {
  id: string; // Internal user ID from database
  iat?: number;
  exp?: number;
};

/**
 * Issue a signed JWT and store it in a secure HttpOnly cookie.
 * Returns the JWT string so the caller can also forward it in the response body.
 */
export async function createAuthToken(payload: JWTPayload): Promise<string> {
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(JWT_EXPIRY)
    .setIssuedAt()
    .sign(JWT_SECRET);
  return token;
}

/**
 * Verify and decrypt an incoming JWT from the `auth_token` cookie.
 * Returns null when the token is missing, expired, or malformed.
 */
export async function verifyAuthToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

/**
 * Create a Next.js {@link Response} that sets the session cookie
 * with hardening: HttpOnly, Secure (prod), SameSite=Lax, Path=/.
 */
export function setSessionCookie(response: Response, token: string): void {
  const isProd = process.env.NEXT_PUBLIC_APP_ENV === "prod";
  response.cookies.set("auth_token", token, {
    maxAge: 60 * 60 * 24 * 7,      // 7 days
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
    path: "/",
    domain: isProd ? process.env.COOKIE_DOMAIN : undefined,
  });
}

/**
 * Return a response that deletes every auth-related cookie.
 */
export function clearAuthCookies(url: string = "/auth/signin"): NextResponse {
  const keyConfig = JSON.parse(
    process.env.NEXT_PUBLIC_COOKIE_KEYS ?? '{"jwt_token":"auth_token"}'
  );
  const res = NextResponse.redirect(new URL(url));
  Object.values(keyConfig).forEach((cookieName: string) => {
    res.cookies.delete(cookieName);
  });
  return res;
}

/**
 * Read `auth_token` from the incoming request cookies.
 */
export function getTokenFromCookies(request: Request): string | null {
  const keyConfig = JSON.parse(
    process.env.NEXT_PUBLIC_COOKIE_KEYS ?? '{"jwt_token":"auth_token"}'
  );
  const name = keyConfig.jwt_token ?? "auth_token";
  return request.cookies.get(name)?.value ?? null;
}
