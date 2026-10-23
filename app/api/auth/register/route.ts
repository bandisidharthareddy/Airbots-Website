import { NextResponse } from "next/server";
import { db, sanitizeUser } from "@/lib/db";
import { hashPassword, signToken, createAuthCookie } from "@/lib/auth";

const VALID_VILLAGES = [
  "Konohagakure",
  "Sunagakure",
  "Kirigakure",
  "Kumogakure",
  "Iwagakure",
];

const DEFAULT_CHAKRA_MAP: Record<string, string> = {
  Konohagakure: "Fire (Katon)",
  Sunagakure: "Wind (Futon)",
  Kirigakure: "Water (Suiton)",
  Kumogakure: "Lightning (Raiton)",
  Iwagakure: "Earth (Doton)",
};

export async function POST(req: Request) {
  try {
    // Restricted: public registration is disabled for club intranet
    const adminKey = req.headers.get("x-admin-key");
    if (!process.env.ADMIN_PROVISION_KEY || adminKey !== process.env.ADMIN_PROVISION_KEY) {
      return NextResponse.json(
        { error: "Public registration is disabled. Member accounts are provisioned exclusively by Airbots administration." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { username, password, village_affiliation, role, ninja_rank, chakra_nature, club_projects } = body;

    // Validation
    if (!username || typeof username !== "string" || username.trim().length < 3) {
      return NextResponse.json(
        { error: "Username must be at least 3 characters long" },
        { status: 400 }
      );
    }

    if (!password || typeof password !== "string" || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    const cleanVillage = VALID_VILLAGES.find(
      (v) => v.toLowerCase() === (village_affiliation || "").toLowerCase()
    );

    if (!cleanVillage) {
      return NextResponse.json(
        {
          error: `Invalid village affiliation. Must be one of: ${VALID_VILLAGES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // Check duplicate
    const existing = await db.user.findUnique({
      where: { username: username.trim() },
    });

    if (existing) {
      return NextResponse.json(
        { error: `Shinobi callsign '${username.trim()}' is already registered in the archives` },
        { status: 409 }
      );
    }

    // Hash password
    const password_hash = await hashPassword(password);

    // Create user
    const newUser = await db.user.create({
      data: {
        username: username.trim(),
        password_hash,
        role: role || "SHINOBI",
        village_affiliation: cleanVillage,
        ninja_rank: ninja_rank || "Genin",
        chakra_nature: chakra_nature || DEFAULT_CHAKRA_MAP[cleanVillage] || "Fire (Katon)",
        missions_completed: 1, // First initiation mission
        club_projects: typeof club_projects === "string" ? club_projects : JSON.stringify(club_projects || ["Foundry Initiation Arc"]),
      },
    });

    const safeUser = sanitizeUser(newUser);
    const token = signToken(safeUser);
    const cookieHeader = createAuthCookie(token);

    const response = NextResponse.json(
      {
        message: "Shinobi Registration Approved // Welcome to the Foundry",
        user: safeUser,
        token,
      },
      { status: 201 }
    );

    response.headers.set("Set-Cookie", cookieHeader);
    return response;
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
