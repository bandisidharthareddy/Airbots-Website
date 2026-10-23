import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRole, SafePortalUser, PortalUser, SupplierRecord } from "@/types/portal";

const JWT_SECRET = process.env.JWT_SECRET || "airbots_collegiate_foundry_secret_key_2026_room_b321_secure";
export const TOKEN_COOKIE_NAME = "airbots_member_session";
export const TOKEN_EXPIRY_SECONDS = 7 * 24 * 60 * 60; // 7 days

export interface JWTPayload {
  userId: string;
  username: string;
  name: string;
  email: string;
  role: UserRole;
  department: string;
}

const ROLE_HIERARCHY: Record<UserRole, number> = {
  member: 1,
  domain_lead: 2,
  application_reviewer: 2,
  student_coordinator: 3,
  faculty_admin: 4,
};

/**
 * Check if a user's role meets or exceeds the required role level
 */
export function canAccess(userRole: UserRole, requiredRole: UserRole): boolean {
  return (ROLE_HIERARCHY[userRole] || 0) >= (ROLE_HIERARCHY[requiredRole] || 0);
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
 * Sign a new JWT token containing essential member session claims
 */
export function signToken(user: SafePortalUser): string {
  const payload: JWTPayload = {
    userId: user.id,
    username: user.username,
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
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
 * Extract token from either the Authorization header or Cookie header
 */
export function extractToken(req: Request): string | null {
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.toLowerCase().startsWith("bearer ")) {
    return authHeader.substring(7).trim();
  }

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
 * Redact sensitive personal data based on viewer's clearance level.
 * Roll numbers and personal mobile numbers are restricted strictly to
 * student coordinators and faculty administration.
 */
export function sanitizeUserForViewer(targetUser: SafePortalUser, viewerRole?: UserRole): SafePortalUser {
  const canViewSensitive = viewerRole && canAccess(viewerRole, "student_coordinator");
  if (canViewSensitive) {
    return targetUser;
  }

  return {
    ...targetUser,
    phone: targetUser.phone ? "[RESTRICTED · COORDINATOR CLEARANCE REQUIRED]" : undefined,
    roll_number: targetUser.roll_number ? "[CONFIDENTIAL ROSTER DATA]" : undefined,
  };
}

/**
 * Sanitize supplier records. Phone numbers are restricted to authenticated members only.
 */
export function sanitizeSupplierForViewer(supplier: SupplierRecord, viewerRole?: UserRole): SupplierRecord {
  if (viewerRole) {
    return supplier;
  }
  return {
    ...supplier,
    phone: "[AUTHENTICATED ACCESS ONLY]",
  };
}
