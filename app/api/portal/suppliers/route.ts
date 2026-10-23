import { NextResponse } from "next/server";
import { extractToken, verifyToken } from "@/lib/portal/auth";
import { getSuppliers } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    const session = token ? verifyToken(token) : null;
    const userRole = session ? session.role : undefined;

    const suppliers = getSuppliers(userRole);
    return NextResponse.json({ success: true, count: suppliers.length, suppliers });
  } catch (err: any) {
    console.error("Suppliers API error:", err);
    return NextResponse.json({ error: "Failed to fetch suppliers." }, { status: 500 });
  }
}
