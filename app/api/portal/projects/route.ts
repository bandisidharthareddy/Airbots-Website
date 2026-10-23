import { NextResponse } from "next/server";
import { getProjects } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const projects = getProjects();
    return NextResponse.json({ success: true, count: projects.length, projects });
  } catch (err: any) {
    console.error("Projects API error:", err);
    return NextResponse.json({ error: "Failed to fetch projects." }, { status: 500 });
  }
}
