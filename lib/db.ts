import fs from "fs";
import path from "path";
import crypto from "crypto";

export interface UserRecord {
  id: string;
  username: string;
  password_hash: string;
  role: string; // "SHINOBI" | "CHUNIN" | "JONIN" | "ANBU" | "HOKAGE" | "FOUNDRY_LEAD"
  village_affiliation: string; // "Konohagakure" | "Sunagakure" | "Kirigakure" | "Kumogakure" | "Iwagakure"
  ninja_rank: string; // "Genin" | "Chunin" | "Special Jonin" | "Jonin" | "ANBU" | "Kage"
  chakra_nature: string; // "Fire" | "Wind" | "Lightning" | "Earth" | "Water" | "Dual Nature"
  missions_completed: number;
  club_projects: string; // JSON string array of project titles
  created_at: string;
  updated_at: string;
}

export type SafeUser = Omit<UserRecord, "password_hash">;

const DB_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DB_DIR, "users_store.json");

// Ensure data directory exists
function ensureDbFile() {
  if (!fs.existsSync(DB_DIR)) {
    fs.mkdirSync(DB_DIR, { recursive: true });
  }

  if (!fs.existsSync(DB_FILE)) {
    // Seed initial demo users with bcrypt hash for 'shinobi123' ($2a$10$wEeVg7O2b/wL8f8o4lX0.e5d7N6zI.G4fG9V9a1YlYI9T2nS9A9qO or similar)
    // We will generate seeded records dynamically if file is missing
    const initialUsers: UserRecord[] = [
      {
        id: "USER#01",
        username: "CHERRY",
        password_hash: "$2a$10$SqV7CTrSszRZ2mzQM0cKHe..lEf5LMwUqdFitMjyUrQbDjVFZu9s2",
        role: "HOKAGE",
        village_affiliation: "Konohagakure",
        ninja_rank: "Grand Foundry Marshal (Kage)",
        chakra_nature: "Fire & Lightning (Katon / Raiton)",
        missions_completed: 120,
        club_projects: JSON.stringify([
          "Foundry Core Architecture",
          "S-Rank Autonomous Heavy Combat Chassis",
          "Cadre Intake Command Matrix",
        ]),
        created_at: new Date("2024-01-01").toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "usr_konoha_01",
        username: "kakashi_hatake",
        password_hash: "$2a$10$y2cK87Bp3HVVy6thBww95uMyEEpEPwgsYzxdu/BmyDk8oaEgU0MZu",
        role: "FOUNDRY_LEAD",
        village_affiliation: "Konohagakure",
        ninja_rank: "Special Jonin",
        chakra_nature: "Fire (Katon)",
        missions_completed: 48,
        club_projects: JSON.stringify([
          "Robo Arena 2.0 Hardox Chassis",
          "ATmega328P Discrete 400Hz PID Loop",
          "Fixed-Wing Autonomous Drone v2",
        ]),
        created_at: new Date("2024-01-15").toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "usr_suna_02",
        username: "gaara_sabaku",
        password_hash: "$2a$10$y2cK87Bp3HVVy6thBww95uMyEEpEPwgsYzxdu/BmyDk8oaEgU0MZu",
        role: "KAGE",
        village_affiliation: "Sunagakure",
        ninja_rank: "Kazekage",
        chakra_nature: "Wind & Earth (Futon / Doton)",
        missions_completed: 82,
        club_projects: JSON.stringify([
          "Desert Sandstorm Telemetry Radar",
          "Magnetic Levitating Heavy Armor Prototyping",
        ]),
        created_at: new Date("2024-02-10").toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "usr_kiri_03",
        username: "zabuza_kiri",
        password_hash: "$2a$10$y2cK87Bp3HVVy6thBww95uMyEEpEPwgsYzxdu/BmyDk8oaEgU0MZu",
        role: "ANBU",
        village_affiliation: "Kirigakure",
        ninja_rank: "ANBU Black Ops",
        chakra_nature: "Water (Suiton)",
        missions_completed: 64,
        club_projects: JSON.stringify([
          "Submersible Autonomous ROV Hull",
          "Acoustic Hydrophone Array Sensor",
        ]),
        created_at: new Date("2024-03-01").toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "usr_kumo_04",
        username: "darui_storm",
        password_hash: "$2a$10$y2cK87Bp3HVVy6thBww95uMyEEpEPwgsYzxdu/BmyDk8oaEgU0MZu",
        role: "JONIN",
        village_affiliation: "Kumogakure",
        ninja_rank: "Jonin Commander",
        chakra_nature: "Lightning (Raiton)",
        missions_completed: 79,
        club_projects: JSON.stringify([
          "High-Voltage Solid State Switch Array",
          "Brushless Drone ESC Telemetry Line",
        ]),
        created_at: new Date("2024-04-12").toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "usr_iwa_05",
        username: "kurotsuchi_stone",
        password_hash: "$2a$10$y2cK87Bp3HVVy6thBww95uMyEEpEPwgsYzxdu/BmyDk8oaEgU0MZu",
        role: "JONIN",
        village_affiliation: "Iwagakure",
        ninja_rank: "Jonin Vanguard",
        chakra_nature: "Earth (Doton)",
        missions_completed: 56,
        club_projects: JSON.stringify([
          "Heavy Titanium Hardox Impact Wedge",
          "Planetary Gearbox FEA Stress Analyzer",
        ]),
        created_at: new Date("2024-05-20").toISOString(),
        updated_at: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(DB_FILE, JSON.stringify(initialUsers, null, 2), "utf-8");
  }
}

function matchUserQuery(u: UserRecord, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return false;

  const uName = u.username.toLowerCase();
  const uId = u.id.toLowerCase();

  // 1. Direct match on username or id
  if (uName === query || uId === query) return true;

  // 2. Composite match e.g. "USER#01 CHERRY" or "CHERRY USER#01"
  if (query === `${uId} ${uName}` || query === `${uName} ${uId}`) return true;

  // 3. Normalized stripped query (remove special chars '#', '-', '_', ':', extra spaces)
  const normQuery = query.replace(/[#\-_:]+/g, " ").replace(/\s+/g, " ").trim();
  const normUId = uId.replace(/[#\-_:]+/g, " ").replace(/\s+/g, " ").trim();
  const normUName = uName.replace(/[#\-_:]+/g, " ").replace(/\s+/g, " ").trim();

  if (normQuery === normUName || normQuery === normUId) return true;
  if (normQuery === `${normUId} ${normUName}` || normQuery === `${normUName} ${normUId}`) return true;

  // 4. Handle "user 01 cherry", "user 1 cherry", "user#1 cherry", "user#01 cherry"
  const strippedUserNumber = query.replace(/^user\s*#?\s*0*1\s*/i, "").trim();
  if (strippedUserNumber && (strippedUserNumber === uName || strippedUserNumber === normUName)) {
    return true;
  }

  // 5. Prefix match for codenames with 4+ characters (e.g. "kakashi" for "kakashi_hatake")
  if (query.length >= 4 && (uName.startsWith(query) || normUName.startsWith(query))) {
    return true;
  }

  return false;
}

function readUsers(): UserRecord[] {
  ensureDbFile();
  try {
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    return JSON.parse(raw) as UserRecord[];
  } catch {
    return [];
  }
}

function writeUsers(users: UserRecord[]): void {
  ensureDbFile();
  fs.writeFileSync(DB_FILE, JSON.stringify(users, null, 2), "utf-8");
}

export function sanitizeUser(user: UserRecord): SafeUser {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password_hash, ...safe } = user;
  return safe;
}

export interface CadreApplication {
  id: string;
  fullName: string;
  studentId: string;
  email: string;
  domain: string;
  statement: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  created_at: string;
  reviewed_by?: string;
}

const CADRE_FILE = path.join(DB_DIR, "cadre_applications.json");

function readApplications(): CadreApplication[] {
  ensureDbFile();
  if (!fs.existsSync(CADRE_FILE)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(CADRE_FILE, "utf-8");
    return JSON.parse(raw) as CadreApplication[];
  } catch {
    return [];
  }
}

function writeApplications(apps: CadreApplication[]): void {
  ensureDbFile();
  fs.writeFileSync(CADRE_FILE, JSON.stringify(apps, null, 2), "utf-8");
}

export const db = {
  user: {
    async findUnique({ where }: { where: { id?: string; username?: string } }): Promise<UserRecord | null> {
      const users = readUsers();
      if (where.id) {
        return users.find((u) => u.id.toLowerCase() === where.id?.toLowerCase() || matchUserQuery(u, where.id!)) || null;
      }
      if (where.username) {
        return users.find((u) => matchUserQuery(u, where.username!)) || null;
      }
      return null;
    },

    async findMany(params?: { where?: Partial<UserRecord> }): Promise<UserRecord[]> {
      const users = readUsers();
      if (!params?.where) return users;
      return users.filter((u) => {
        for (const [key, val] of Object.entries(params.where!)) {
          if ((u as unknown as Record<string, unknown>)[key] !== val) return false;
        }
        return true;
      });
    },

    async create({
      data,
    }: {
      data: {
        id?: string;
        username: string;
        password_hash: string;
        role?: string;
        village_affiliation: string;
        ninja_rank?: string;
        chakra_nature?: string;
        missions_completed?: number;
        club_projects?: string;
      };
    }): Promise<UserRecord> {
      const users = readUsers();
      const existing = users.find((u) => u.username.toLowerCase() === data.username.toLowerCase());
      if (existing) {
        throw new Error("Username already registered in Shinobi Registry");
      }

      const id = data.id || "usr_" + crypto.randomBytes(6).toString("hex");
      const newUser: UserRecord = {
        id,
        username: data.username.trim(),
        password_hash: data.password_hash,
        role: data.role || "SHINOBI",
        village_affiliation: data.village_affiliation,
        ninja_rank: data.ninja_rank || "Genin",
        chakra_nature: data.chakra_nature || "Fire (Katon)",
        missions_completed: data.missions_completed ?? 0,
        club_projects: data.club_projects || "[]",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      users.push(newUser);
      writeUsers(users);
      return newUser;
    },

    async update({
      where,
      data,
    }: {
      where: { id: string };
      data: Partial<Omit<UserRecord, "id">>;
    }): Promise<UserRecord> {
      const users = readUsers();
      const index = users.findIndex((u) => u.id === where.id);
      if (index === -1) {
        throw new Error("Shinobi record not found");
      }
      users[index] = {
        ...users[index],
        ...data,
        updated_at: new Date().toISOString(),
      };
      writeUsers(users);
      return users[index];
    },

    async delete({ where }: { where: { id: string } }): Promise<boolean> {
      let users = readUsers();
      const initialLen = users.length;
      users = users.filter((u) => u.id !== where.id);
      writeUsers(users);
      return users.length < initialLen;
    },
  },

  cadreApplication: {
    async findMany(): Promise<CadreApplication[]> {
      return readApplications();
    },

    async findUnique({ where }: { where: { id: string } }): Promise<CadreApplication | null> {
      const apps = readApplications();
      return apps.find((a) => a.id === where.id) || null;
    },

    async create({ data }: { data: Omit<CadreApplication, "id" | "created_at" | "status"> }): Promise<CadreApplication> {
      const apps = readApplications();
      const newApp: CadreApplication = {
        id: "app_" + crypto.randomBytes(5).toString("hex"),
        ...data,
        status: "PENDING",
        created_at: new Date().toISOString(),
      };
      apps.unshift(newApp);
      writeApplications(apps);
      return newApp;
    },

    async update({
      where,
      data,
    }: {
      where: { id: string };
      data: Partial<Pick<CadreApplication, "status" | "reviewed_by">>;
    }): Promise<CadreApplication> {
      const apps = readApplications();
      const index = apps.findIndex((a) => a.id === where.id);
      if (index === -1) {
        throw new Error("Application record not found");
      }
      apps[index] = {
        ...apps[index],
        ...data,
      };
      writeApplications(apps);
      return apps[index];
    },

    async delete({ where }: { where: { id: string } }): Promise<boolean> {
      let apps = readApplications();
      const initialLen = apps.length;
      apps = apps.filter((a) => a.id !== where.id);
      writeApplications(apps);
      return apps.length < initialLen;
    },
  },
};
