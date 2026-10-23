import { NextResponse } from "next/server";
import { clearAuthCookie } from "@/lib/portal/auth";

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: "Logged out successfully" },
    { status: 200 }
  );

  response.headers.set("Set-Cookie", clearAuthCookie());
  return response;
}
