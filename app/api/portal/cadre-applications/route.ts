import { NextResponse } from "next/server";
import { extractToken, verifyToken, canAccess } from "@/lib/portal/auth";

// Authenticated application reviewers fetch applicant records & submitted screening tasks
export async function GET(req: Request) {
  const token = extractToken(req);
  if (!token) {
    return NextResponse.json({ error: "Unauthorized: Reviewer login required." }, { status: 401 });
  }

  const session = verifyToken(token);
  if (!session || !canAccess(session.role, "application_reviewer")) {
    return NextResponse.json(
      { error: "Forbidden: Application Reviewer or Administrator clearance required." },
      { status: 403 }
    );
  }

  const sampleApplications = [
    {
      id: "APP-2026-081",
      name: "Rohit Kulkarni",
      rollNo: "22071A04G1",
      email: "rohit.k@example.com",
      phone: "+91 98765 43210",
      branch: "ECE (Electronics & Communication)",
      division: "Autonomous Systems",
      skills: ["ROS 2", "Python", "LiDAR SLAM", "Nav2"],
      statement: "Developed autonomous indoor differential drive bot using RPLiDAR A1 and Cartographer SLAM.",
      status: "TASK_ASSIGNED",
      task: {
        title: "Simulation Challenge: EKF Sensor Fusion in Gazebo",
        deadline: "2026-10-30",
        submissionUrl: "https://github.com/rohitk-robotics/ekf-slam-gazebo",
        status: "SUBMITTED"
      }
    },
    {
      id: "APP-2026-082",
      name: "Pooja Reddy",
      rollNo: "23071A05B4",
      email: "pooja.reddy@example.com",
      phone: "+91 94401 23456",
      branch: "Mechanical Engineering",
      division: "Combat Robotics",
      skills: ["SolidWorks", "ANSYS", "CNC Machining", "Hardox Fabrication"],
      statement: "Experienced in chassis FEA and spinning weapon inertia balancing up to 8,000 RPM.",
      status: "UNDER_REVIEW",
      task: {
        title: "Titan-60 Glacis Armor Stress Simulation",
        deadline: "2026-10-31",
        submissionUrl: "",
        status: "PENDING_SUBMISSION"
      }
    },
    {
      id: "APP-2026-083",
      name: "Varun Teja",
      rollNo: "22071A12A2",
      email: "varun.t@example.com",
      phone: "+91 91234 56789",
      branch: "Aeronautical Engineering",
      division: "Aerospace Drones",
      skills: ["ArduPilot", "Mission Planner", "Aerodynamics", "EPP Foam Cutting"],
      statement: "Built 1200mm flying wing with telemetry downlink and 45-minute continuous endurance.",
      status: "ACCEPTED",
      task: {
        title: "Aero-116 Airfoil Drag Polar Generation",
        deadline: "2026-10-20",
        submissionUrl: "https://github.com/varun-aero/mh60-polar-verification",
        status: "EVALUATED",
        score: 95
      }
    }
  ];

  return NextResponse.json({
    applications: sampleApplications,
    total: sampleApplications.length,
    timestamp: new Date().toISOString()
  });
}

export async function PATCH(req: Request) {
  try {
    const token = extractToken(req);
    if (!token) {
      return NextResponse.json({ error: "Unauthorized: Reviewer login required." }, { status: 401 });
    }

    const session = verifyToken(token);
    if (!session || !canAccess(session.role, "application_reviewer")) {
      return NextResponse.json(
        { error: "Forbidden: Application Reviewer or Administrator clearance required." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { id, status, score, reviewerNotes } = body;

    return NextResponse.json({
      success: true,
      message: `Application ${id} status updated to ${status}.`,
      updated: { id, status, score, reviewerNotes }
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
