import { NextResponse } from "next/server";
import { extractToken, verifyToken } from "@/lib/portal/auth";
import { globalSearch } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q") || "";

    const token = extractToken(req);
    const session = token ? verifyToken(token) : null;
    const userRole = session ? session.role : "member";

    const results = globalSearch(query, userRole);

    return NextResponse.json({
      success: true,
      query,
      count: results.length,
      results,
    });
  } catch (err: any) {
    console.error("Global search API error:", err);
    return NextResponse.json({ error: "Failed to execute search." }, { status: 500 });
  }
}
