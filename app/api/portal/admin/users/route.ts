import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess, sanitizeUserForViewer } from "@/lib/portal/auth";
import { getUsers, updateUserRole, getUserById } from "@/lib/portal/db";
import { UserRole } from "@/types/portal";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "student_coordinator")) {
      return NextResponse.json({ error: "Forbidden: Coordinator clearance required." }, { status: 403 });
    }

    const users = getUsers().map((u) => {
      const { password_hash, ...safe } = u;
      return sanitizeUserForViewer(safe, session.role);
    });

    return NextResponse.json({ success: true, count: users.length, users });
  } catch (err: any) {
    console.error("Admin Users GET error:", err);
    return NextResponse.json({ error: "Failed to fetch users." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "faculty_admin")) {
      return NextResponse.json(
        { error: "Forbidden: Only Faculty Administration may modify member permissions." },
        { status: 403 }
      );
    }

    const actor = getUserById(session.userId);
    if (!actor) return NextResponse.json({ error: "Admin profile not found." }, { status: 404 });

    const body = await req.json();
    const { userId, role } = body;

    if (!userId || !role) {
      return NextResponse.json({ error: "userId and role are required." }, { status: 400 });
    }

    const updatedUser = updateUserRole(userId, role as UserRole, {
      id: actor.id,
      name: actor.name,
      role: actor.role,
    });

    if (!updatedUser) {
      return NextResponse.json({ error: "Target user not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, user: updatedUser });
  } catch (err: any) {
    console.error("Admin Users PATCH error:", err);
    return NextResponse.json({ error: "Failed to update user." }, { status: 500 });
  }
}
