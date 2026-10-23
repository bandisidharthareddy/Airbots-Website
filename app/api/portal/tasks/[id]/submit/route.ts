import { NextResponse } from "next/server";
import { extractToken, verifyToken } from "@/lib/portal/auth";
import { getRecruitmentTaskById, createSubmission, getUserById } from "@/lib/portal/db";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const taskId = params.id;
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized: Member login required to submit solutions." }, { status: 401 });
    }

    const session = verifyToken(token);
    if (!session) {
      return NextResponse.json({ error: "Invalid session." }, { status: 401 });
    }

    const user = getUserById(session.userId);
    if (!user) {
      return NextResponse.json({ error: "User profile not found." }, { status: 404 });
    }

    const task = getRecruitmentTaskById(taskId);
    if (!task) {
      return NextResponse.json({ error: "Recruitment task not found." }, { status: 404 });
    }

    const body = await req.json();
    const { submission_url, submission_text, file_url } = body;

    if (!submission_url && !submission_text && !file_url) {
      return NextResponse.json(
        { error: "Provide a submission URL (GitHub/CAD/Drive), write-up, or file link." },
        { status: 400 }
      );
    }

    const submission = createSubmission({
      task_id: task.id,
      user_id: user.id,
      user_name: user.name,
      domain_id: task.domain_id,
      submission_url: submission_url || undefined,
      submission_text: submission_text || undefined,
      file_url: file_url || undefined,
      status: "submitted",
    });

    return NextResponse.json({ success: true, submission }, { status: 201 });
  } catch (err: any) {
    console.error("Submission error:", err);
    return NextResponse.json({ error: "Failed to record submission." }, { status: 500 });
  }
}
