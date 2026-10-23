import { NextResponse } from "next/server";

// In-memory or simulated database of candidate task submissions
const CANDIDATE_TASKS_STORE: Array<{
  id: string;
  candidateEmail: string;
  candidateName: string;
  division: string;
  taskTitle: string;
  submissionUrl: string;
  notes: string;
  submittedAt: string;
  status: "SUBMITTED" | "UNDER_REVIEW" | "APPROVED" | "REVISION_REQUESTED";
  score?: number;
}> = [
  {
    id: "TASK-SUB-01",
    candidateEmail: "candidate1@example.com",
    candidateName: "Aditya Verma",
    division: "Combat Robotics",
    taskTitle: "Hardox 500 Glacis FEA Stress Analysis",
    submissionUrl: "https://github.com/airbots-applicant/fea-glacis-analysis",
    notes: "FEA report in PDF with ANSYS 2024 simulation meshes.",
    submittedAt: new Date().toISOString(),
    status: "SUBMITTED"
  }
];

// Candidates fetch or submit their technical screening assignments
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email");

  if (!email) {
    return NextResponse.json({ submissions: CANDIDATE_TASKS_STORE });
  }

  const matches = CANDIDATE_TASKS_STORE.filter(
    (t) => t.candidateEmail.toLowerCase() === email.toLowerCase()
  );

  return NextResponse.json({ submissions: matches });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, name, division, submissionUrl, notes } = body;

    if (!email || !submissionUrl) {
      return NextResponse.json(
        { error: "Candidate email and submission URL are required." },
        { status: 400 }
      );
    }

    // Validate URL protocol to prevent javascript: or internal protocol injection
    try {
      const parsedUrl = new URL(submissionUrl);
      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        return NextResponse.json(
          { error: "Invalid submission URL protocol. Must be https:// or http://" },
          { status: 400 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Malformed submission URL format." },
        { status: 400 }
      );
    }

    const newRecord = {
      id: `TASK-SUB-${Date.now().toString(36).toUpperCase()}`,
      candidateEmail: email,
      candidateName: name || "Applicant Operative",
      division: division || "General Proving Ground",
      taskTitle: "Screening Challenge Deliverable",
      submissionUrl,
      notes: notes || "",
      submittedAt: new Date().toISOString(),
      status: "SUBMITTED" as const
    };

    CANDIDATE_TASKS_STORE.push(newRecord);

    return NextResponse.json({
      success: true,
      message: "Task submission recorded in the Room B-321 candidate evaluation ledger.",
      submission: newRecord
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to submit candidate task." },
      { status: 500 }
    );
  }
}
