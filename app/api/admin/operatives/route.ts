import { NextResponse } from "next/server";
import { db, sanitizeUser } from "@/lib/db";
import { getAuthUserFromRequest, hashPassword } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const currentUser = getAuthUserFromRequest(req);
    const isPrivileged = currentUser && ["HOKAGE", "KAGE", "FOUNDRY_LEAD"].includes(currentUser.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Executive council clearance required to view operative archives" },
        { status: 403 }
      );
    }

    const users = await db.user.findMany();
    const sanitized = users.map(sanitizeUser);
    return NextResponse.json({ operatives: sanitized }, { status: 200 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to load operatives";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const currentUser = getAuthUserFromRequest(req);
    const isPrivileged = currentUser && ["HOKAGE", "KAGE"].includes(currentUser.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Hokage supreme permissions required to modify operative parameters" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { id, role, ninja_rank, village_affiliation, chakra_nature, missions_completed, club_projects, new_password } = body;

    if (!id) {
      return NextResponse.json({ error: "Operative ID required" }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {};
    if (role) updateData.role = role;
    if (ninja_rank) updateData.ninja_rank = ninja_rank;
    if (village_affiliation) updateData.village_affiliation = village_affiliation;
    if (chakra_nature) updateData.chakra_nature = chakra_nature;
    if (typeof missions_completed === "number") updateData.missions_completed = missions_completed;
    if (club_projects) {
      updateData.club_projects = typeof club_projects === "string" ? club_projects : JSON.stringify(club_projects);
    }
    if (new_password && typeof new_password === "string" && new_password.length >= 6) {
      updateData.password_hash = await hashPassword(new_password);
    }

    const updated = await db.user.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      message: `Operative [${updated.username}] updated successfully`,
      operative: sanitizeUser(updated),
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update operative";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const currentUser = getAuthUserFromRequest(req);
    const isPrivileged = currentUser && ["HOKAGE", "KAGE"].includes(currentUser.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Hokage clearance required to provision new club operatives" },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { id, username, password, role, village_affiliation, ninja_rank, chakra_nature, club_projects } = body;

    if (!username || !password) {
      return NextResponse.json({ error: "Username and password required" }, { status: 400 });
    }

    const password_hash = await hashPassword(password);
    const newOperative = await db.user.create({
      data: {
        id: id || undefined,
        username: username.trim(),
        password_hash,
        role: role || "SHINOBI",
        village_affiliation: village_affiliation || "Konohagakure",
        ninja_rank: ninja_rank || "Genin",
        chakra_nature: chakra_nature || "Fire (Katon)",
        missions_completed: 0,
        club_projects: typeof club_projects === "string" ? club_projects : JSON.stringify(club_projects || []),
      },
    });

    return NextResponse.json({
      message: `Operative [${newOperative.username}] provisioned into permanent archives`,
      operative: sanitizeUser(newOperative),
    }, { status: 201 });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Provisioning failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const currentUser = getAuthUserFromRequest(req);
    const isPrivileged = currentUser && ["HOKAGE", "KAGE"].includes(currentUser.role.toUpperCase());
    if (!isPrivileged) {
      return NextResponse.json(
        { error: "Unauthorized: Supreme authority required to decommission operative" },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Operative ID required" }, { status: 400 });
    }

    if (id === currentUser.userId) {
      return NextResponse.json({ error: "Cannot decommission active session Hokage" }, { status: 400 });
    }

    const success = await db.user.delete({ where: { id } });
    return NextResponse.json({ success, message: "Operative decommissioned from ledger" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Decommission failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
