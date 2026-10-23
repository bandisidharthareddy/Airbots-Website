import { NextResponse } from "next/server";
import { extractToken, verifyToken, sanitizeUserForViewer } from "@/lib/portal/auth";
import { getUserById } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const user = getUserById(payload.userId);
    if (!user) {
      return NextResponse.json({ authenticated: false, user: null }, { status: 401 });
    }

    const { password_hash, ...safeUser } = user;
    const sanitizedUser = sanitizeUserForViewer(safeUser, user.role);

    return NextResponse.json({
      authenticated: true,
      user: sanitizedUser,
    });
  } catch (err) {
    console.error("Auth Me API error:", err);
    return NextResponse.json({ authenticated: false, user: null }, { status: 500 });
  }
}
