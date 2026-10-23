import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";
import { getRecruitmentTasks, createRecruitmentTask, getUserById } from "@/lib/portal/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const domainId = searchParams.get("domain") || undefined;

    const tasks = getRecruitmentTasks(domainId);
    return NextResponse.json({ success: true, count: tasks.length, tasks });
  } catch (err: any) {
    console.error("Tasks GET error:", err);
    return NextResponse.json({ error: "Failed to fetch tasks." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "domain_lead")) {
      return NextResponse.json(
        { error: "Forbidden: Domain Leads and above may create recruitment challenges." },
        { status: 403 }
      );
    }

    const user = getUserById(session.userId);
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    const body = await req.json();
    const { domain_id, domain_name, title, description, instructions, deliverables, resources } = body;

    if (!title || !domain_id || !domain_name) {
      return NextResponse.json({ error: "Missing required fields (title, domain_id, domain_name)." }, { status: 400 });
    }

    const newTask = createRecruitmentTask(
      {
        domain_id,
        domain_name,
        title,
        description: description || "",
        instructions: instructions || "",
        deliverables: Array.isArray(deliverables) ? deliverables : ["Documented Solution"],
        resources: Array.isArray(resources) ? resources : [],
        status: "active",
      },
      { id: user.id, name: user.name, role: user.role }
    );

    return NextResponse.json({ success: true, task: newTask }, { status: 201 });
  } catch (err: any) {
    console.error("Task POST error:", err);
    return NextResponse.json({ error: "Failed to create task." }, { status: 500 });
  }
}
