import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";

const COMMITTEE_MEMBERS = [
  {
    role: "Lead Student Coordinator",
    name: "K. Ritheesh Dath",
    year_dept: "4th Year · Dept. of Electronics & Instrumentation Engineering",
    rollNumber: "23071A1039",
    phone: "+91 96424 09450",
    email: "ritheesh.23071a1039@vnrvjiet.in",
  },
  {
    role: "Core Committee & Systems Architect",
    name: "Y. Yashashree",
    year_dept: "2nd Year · Robotics & Artificial Intelligence (RAI)",
    rollNumber: "25071A3963",
    phone: "+91 90630 78209",
    email: "yashashree.25071a3963@vnrvjiet.in",
  },
];

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: "Invalid session token" }, { status: 401 });
    }

    const isPrivileged = canAccess(payload.role, "student_coordinator");

    const sanitizedCommittee = COMMITTEE_MEMBERS.map((m) => ({
      role: m.role,
      name: m.name,
      year_dept: m.year_dept,
      rollNumber: isPrivileged ? m.rollNumber : "[RESTRICTED: COORDINATOR CLEARANCE REQUIRED]",
      phone: isPrivileged ? m.phone : "[RESTRICTED: COORDINATOR CLEARANCE REQUIRED]",
      email: isPrivileged ? m.email : "[RESTRICTED: COORDINATOR CLEARANCE REQUIRED]",
    }));

    return NextResponse.json({
      committee: sanitizedCommittee,
      isPrivileged,
      viewerRole: payload.role,
    });
  } catch (err) {
    console.error("Committee API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
