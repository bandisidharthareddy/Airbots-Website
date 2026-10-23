import { NextResponse } from "next/server";

// Hardened Lockdown: Public Cadre intake is strictly concluded
export async function POST(req: Request) {
  return NextResponse.json(
    {
      error: "Cadre intake cycle is concluded. Room B-321 is not accepting new registrations at this time.",
      intakeStatus: "CONCLUDED",
      nextCycleEstimated: "AUTUMN 2026",
      candidateLoginUrl: "/cadre-intake#candidate-portal",
      code: "ERR_INTAKE_CYCLE_CONCLUDED_403"
    },
    { status: 403 }
  );
}

export async function GET() {
  return NextResponse.json({
    intakeStatus: "CONCLUDED",
    message: "Room B-321 Cadre Intake is currently closed.",
    contact: "airbots@vnrvjiet.in"
  });
}
