import { NextResponse } from "next/server";
import { getCompetitions } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const competitions = getCompetitions();
    return NextResponse.json({ success: true, count: competitions.length, competitions });
  } catch (err: any) {
    console.error("Competitions API error:", err);
    return NextResponse.json({ error: "Failed to fetch competitions." }, { status: 500 });
  }
}
