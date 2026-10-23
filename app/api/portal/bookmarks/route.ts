import { NextResponse } from "next/server";
import { extractToken, verifyToken } from "@/lib/portal/auth";
import { getBookmarks, toggleBookmark } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session) return NextResponse.json({ error: "Invalid session." }, { status: 401 });

    const bookmarks = getBookmarks(session.userId);
    return NextResponse.json({ success: true, count: bookmarks.length, bookmarks });
  } catch (err: any) {
    console.error("Bookmarks GET error:", err);
    return NextResponse.json({ error: "Failed to fetch bookmarks." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

    const session = verifyToken(token);
    if (!session) return NextResponse.json({ error: "Invalid session." }, { status: 401 });

    const body = await req.json();
    const { target_type, target_id, title, category } = body;

    if (!target_type || !target_id || !title) {
      return NextResponse.json({ error: "Target type, id, and title are required." }, { status: 400 });
    }

    const isBookmarked = toggleBookmark(session.userId, {
      target_type,
      target_id,
      title,
      category: category || "general",
    });

    return NextResponse.json({ success: true, isBookmarked });
  } catch (err: any) {
    console.error("Bookmarks POST error:", err);
    return NextResponse.json({ error: "Failed to toggle bookmark." }, { status: 500 });
  }
}
