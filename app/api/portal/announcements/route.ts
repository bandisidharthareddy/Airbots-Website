import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";
import { getAnnouncements, createAnnouncement, getUserById } from "@/lib/portal/db";
import { UserRole } from "@/types/portal";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    const session = token ? verifyToken(token) : null;
    const userRole = session ? session.role : undefined;

    const announcements = getAnnouncements(userRole);
    return NextResponse.json({ success: true, count: announcements.length, announcements });
  } catch (err: any) {
    console.error("Announcements GET error:", err);
    return NextResponse.json({ error: "Failed to fetch announcements." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "student_coordinator")) {
      return NextResponse.json(
        { error: "Forbidden: Coordinators and Faculty Admin only may publish club announcements." },
        { status: 403 }
      );
    }

    const user = getUserById(session.userId);
    if (!user) return NextResponse.json({ error: "User not found." }, { status: 404 });

    const body = await req.json();
    const { title, content, priority, target_role, pinned } = body;

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required." }, { status: 400 });
    }

    const newAnn = createAnnouncement(
      {
        title,
        content,
        priority: priority || "normal",
        author_id: user.id,
        author_name: user.name,
        author_role: user.role === "faculty_admin" ? "Faculty Coordinator" : "Student Coordinator",
        target_role: (target_role as UserRole) || "member",
        pinned: !!pinned,
      },
      { id: user.id, name: user.name, role: user.role }
    );

    return NextResponse.json({ success: true, announcement: newAnn }, { status: 201 });
  } catch (err: any) {
    console.error("Announcement POST error:", err);
    return NextResponse.json({ error: "Failed to create announcement." }, { status: 500 });
  }
}
