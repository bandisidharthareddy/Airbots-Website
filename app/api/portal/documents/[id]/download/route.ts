import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";
import { getDocumentById, logAudit } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const docId = params.id;
    const token = extractToken(req);
    const session = token ? verifyToken(token) : null;
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required to download internal documents." },
        { status: 401 }
      );
    }
    const userRole = session.role;

    const doc = getDocumentById(docId, userRole);
    if (!doc) {
      return NextResponse.json(
        { error: "Document not found or access clearance insufficient." },
        { status: 404 }
      );
    }

    // Role clearance verification
    if (doc.min_role !== "member" && (!userRole || !canAccess(userRole, doc.min_role))) {
      return NextResponse.json(
        { error: `Forbidden: Clearance level '${doc.min_role}' required to access this file.` },
        { status: 403 }
      );
    }

    // Determine physical path (internal originals stored outside public/)
    let physicalPath: string;
    if (doc.file_url.startsWith("/assets/docs/originals/")) {
      const fileName = path.basename(doc.file_url);
      physicalPath = path.join(process.cwd(), "private", "docs", "originals", fileName);
    } else if (doc.file_url.startsWith("/uploads/")) {
      const fileName = path.basename(doc.file_url);
      physicalPath = path.join(process.cwd(), "public", "uploads", fileName);
    } else {
      physicalPath = path.join(process.cwd(), "public", doc.file_url.replace(/^\//, ""));
    }

    if (!fs.existsSync(physicalPath)) {
      return NextResponse.json({ error: "Physical file asset missing from storage." }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(physicalPath);
    const contentType = doc.file_type || "application/octet-stream";

    if (session) {
      logAudit({
        actor_id: session.userId,
        actor_name: session.name,
        actor_role: session.role,
        action: "DOCUMENT_DOWNLOAD",
        target_type: "document",
        target_id: doc.id,
        details: `Downloaded "${doc.title}" (${doc.file_name})`,
      });
    }

    const response = new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": `attachment; filename="${encodeURIComponent(doc.file_name)}"`,
        "Content-Length": fileBuffer.length.toString(),
      },
    });

    return response;
  } catch (err: any) {
    console.error("Document download error:", err);
    return NextResponse.json({ error: "Failed to download document." }, { status: 500 });
  }
}
