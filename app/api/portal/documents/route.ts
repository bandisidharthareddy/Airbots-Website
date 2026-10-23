import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";
import { getUserById, getDocuments, createDocument } from "@/lib/portal/db";
import { DocumentCategory, UserRole } from "@/types/portal";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const token = extractToken(req);
    const session = token ? verifyToken(token) : null;
    const userRole = session ? session.role : undefined;

    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || undefined;
    const query = searchParams.get("q") || undefined;

    const docs = getDocuments(userRole, { category, query });
    return NextResponse.json({ success: true, count: docs.length, documents: docs });
  } catch (err: any) {
    console.error("Documents GET error:", err);
    return NextResponse.json({ error: "Failed to fetch documents." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized: Member authentication required." }, { status: 401 });
    }

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "domain_lead")) {
      return NextResponse.json(
        { error: "Forbidden: Only Domain Leads, Coordinators, or Faculty Admin may upload documents." },
        { status: 403 }
      );
    }

    const user = getUserById(session.userId);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const contentType = req.headers.get("content-type") || "";

    // Support both FormData (file upload) and JSON payload
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const file = formData.get("file") as File | null;
      const title = (formData.get("title") as string) || (file ? file.name : "Untitled Document");
      const description = (formData.get("description") as string) || "";
      const category = (formData.get("category") as DocumentCategory) || "projects";
      const tagsRaw = (formData.get("tags") as string) || "";
      const tags = tagsRaw.split(",").map((t) => t.trim()).filter(Boolean);
      const minRole = (formData.get("min_role") as UserRole) || "member";

      if (!file) {
        return NextResponse.json({ error: "No file provided in form data." }, { status: 400 });
      }

      // Max size limit: 25MB
      if (file.size > 25 * 1024 * 1024) {
        return NextResponse.json({ error: "File exceeds maximum size limit of 25MB." }, { status: 400 });
      }

      // Save file to public/uploads/
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true });
      }

      const safeFileName = `${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const destPath = path.join(uploadsDir, safeFileName);
      const bytes = await file.arrayBuffer();
      fs.writeFileSync(destPath, Buffer.from(bytes));

      const fileUrl = `/uploads/${safeFileName}`;

      const newDoc = createDocument(
        {
          title,
          description,
          category,
          tags: tags.length ? tags : ["General", category],
          min_role: minRole,
          file_name: file.name,
          file_url: fileUrl,
          file_size: file.size,
          file_type: file.type || "application/octet-stream",
          extracted_text: `${title} ${description} ${tags.join(" ")}`,
          uploader_id: user.id,
          uploader_name: user.name,
          is_official_ingested: false,
          status: "approved",
        },
        { id: user.id, name: user.name, role: user.role }
      );

      return NextResponse.json({ success: true, document: newDoc }, { status: 201 });
    } else {
      // JSON payload upload
      const body = await req.json();
      const { title, description, category, tags, min_role, file_name, file_url, file_size, file_type, extracted_text } = body;

      if (!title || !file_name || !file_url) {
        return NextResponse.json({ error: "Missing required document fields (title, file_name, file_url)." }, { status: 400 });
      }

      const newDoc = createDocument(
        {
          title,
          description: description || "",
          category: category || "projects",
          tags: Array.isArray(tags) ? tags : ["General"],
          min_role: min_role || "member",
          file_name,
          file_url,
          file_size: file_size || 0,
          file_type: file_type || "application/octet-stream",
          extracted_text: extracted_text || `${title} ${description}`,
          uploader_id: user.id,
          uploader_name: user.name,
          is_official_ingested: false,
          status: "approved",
        },
        { id: user.id, name: user.name, role: user.role }
      );

      return NextResponse.json({ success: true, document: newDoc }, { status: 201 });
    }
  } catch (err: any) {
    console.error("Document upload API error:", err);
    return NextResponse.json({ error: "Failed to upload document." }, { status: 500 });
  }
}
