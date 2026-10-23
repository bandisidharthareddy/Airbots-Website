import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";
import { getAuditLogs } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "student_coordinator")) {
      return NextResponse.json({ error: "Forbidden: Coordinator clearance required." }, { status: 403 });
    }

    const logs = getAuditLogs(session.role);
    return NextResponse.json({ success: true, count: logs.length, logs });
  } catch (err: any) {
    console.error("Admin Audit GET error:", err);
    return NextResponse.json({ error: "Failed to fetch audit records." }, { status: 500 });
  }
}
