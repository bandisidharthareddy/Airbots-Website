import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { SafeUser } from "./db";

const JWT_SECRET = process.env.JWT_SECRET || "airbots_ninja_foundry_secret_key_2026_room_b321";
const TOKEN_COOKIE_NAME = "airbots_shinobi_token";
const TOKEN_EXPIRY_SECONDS = 7 * 24 * 60 * 60; // 7 days

export interface JWTPayload {
  userId: string;
  username: string;
  role: string;
  village_affiliation: string;
  ninja_rank: string;
}

/**
 * Hash a plain text password using bcryptjs with 10 salt rounds
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

/**
 * Compare plain text password against stored bcrypt hash
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Sign a new JWT token containing essential Shinobi claims
 */
export function signToken(user: SafeUser): string {
  const payload: JWTPayload = {
    userId: user.id,
    username: user.username,
    role: user.role,
    village_affiliation: user.village_affiliation,
    ninja_rank: user.ninja_rank,
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: TOKEN_EXPIRY_SECONDS,
  });
}

/**
 * Verify and decode an incoming JWT token
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch {
    return null;
  }
}

/**
 * Build a Set-Cookie header string for HTTP-only session cookie
 */
export function createAuthCookie(token: string): string {
  const isProd = process.env.NODE_ENV === "production";
  return `${TOKEN_COOKIE_NAME}=${token}; Path=/; HttpOnly; Max-Age=${TOKEN_EXPIRY_SECONDS}; SameSite=Lax${
    isProd ? "; Secure" : ""
  }`;
}

/**
 * Build a Set-Cookie header string to expire and clear the auth cookie
 */
export function clearAuthCookie(): string {
  return `${TOKEN_COOKIE_NAME}=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax`;
}

/**
 * Extract token from either the Authorization: Bearer <token> header or the Cookie header
 */
export function extractToken(req: Request): string | null {
  // Check Authorization header
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.substring(7).trim();
  }

  // Check Cookie header
  const cookieHeader = req.headers.get("cookie");
  if (cookieHeader) {
    const cookies = cookieHeader.split(";").map((c) => c.trim());
    const authCookie = cookies.find((c) => c.startsWith(`${TOKEN_COOKIE_NAME}=`));
    if (authCookie) {
      return decodeURIComponent(authCookie.substring(TOKEN_COOKIE_NAME.length + 1));
    }
  }

  return null;
}

/**
 * Convenience helper to verify token directly from request
 */
export function getAuthUserFromRequest(req: Request): JWTPayload | null {
  const token = extractToken(req);
  if (!token) return null;
  return verifyToken(token);
}
