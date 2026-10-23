import { NextResponse } from "next/server";
import { getAuthUserFromRequest } from "@/lib/auth";
import { getGDriveStatus, APPS_SCRIPT_TEMPLATE } from "@/lib/gdrive";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const user = getAuthUserFromRequest(req);
    const isPrivileged = user && ["HOKAGE", "KAGE", "FOUNDRY_LEAD"].includes(user.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Executive council clearance required to inspect cloud database bridge" },
        { status: 403 }
      );
    }

    const status = getGDriveStatus();
    return NextResponse.json({
      status,
      scriptTemplate: APPS_SCRIPT_TEMPLATE,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to get GDrive status";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = getAuthUserFromRequest(req);
    const isPrivileged = user && ["HOKAGE", "KAGE"].includes(user.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Hokage clearance required to trigger cloud database synchronization" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const testUrl = body.testUrl || process.env.GDRIVE_DATABASE_URL;

    if (!testUrl) {
      return NextResponse.json({
        success: false,
        message: "No Google Drive database endpoint configured yet. Add GDRIVE_DATABASE_URL to .env.local or paste it to test.",
      });
    }

    // Attempt ping
    const res = await fetch(testUrl + "?action=all");
    if (!res.ok) {
      throw new Error(`Google Drive endpoint returned status HTTP ${res.status}`);
    }

    const data = await res.json();
    return NextResponse.json({
      success: true,
      message: "Successfully reached Google Drive Cloud Database in Club account!",
      data,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to connect to Google Drive";
    return NextResponse.json({ success: false, error: msg }, { status: 400 });
  }
}
