const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const dataDir = path.join(__dirname, "..", "data");

const cherryHash = bcrypt.hashSync("cherry@m06", 10);
const userHash = bcrypt.hashSync("airbots2026", 10);

const cleanUsers = [
  {
    id: "USER#01",
    username: "CHERRY",
    password_hash: cherryHash,
    role: "HOKAGE",
    village_affiliation: "Konohagakure",
    ninja_rank: "Grand Foundry Marshal (Kage)",
    chakra_nature: "Fire & Lightning (Katon / Raiton)",
    missions_completed: 142,
    club_projects: JSON.stringify([
      "Foundry Core Architecture",
      "S-Rank Autonomous Heavy Combat Chassis",
      "Cadre Intake Command Matrix",
      "Room B-321 Kinetic Safety Interlock"
    ]),
    created_at: "2024-01-01T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-25071A66",
    username: "sidhartha_reddy_bandi",
    password_hash: userHash,
    role: "CHUNIN",
    village_affiliation: "Konohagakure",
    ninja_rank: "Cadre Engineer",
    chakra_nature: "Fire (Katon)",
    missions_completed: 12,
    club_projects: JSON.stringify([
      "Cadre Induction // POWER ELECTRONICS & HIGH-CURRENT DISTRIBUTION",
      "Brushless ESC PWM Calibration"
    ]),
    created_at: "2026-10-13T14:53:47.821Z",
    updated_at: new Date().toISOString()
  }
];

fs.writeFileSync(
  path.join(dataDir, "users_store.json"),
  JSON.stringify(cleanUsers, null, 2),
  "utf-8"
);

// Clear cadre applications to clean production state
fs.writeFileSync(
  path.join(dataDir, "cadre_applications.json"),
  JSON.stringify([], null, 2),
  "utf-8"
);

console.log("Clean production database initialized.");
console.log(`Users: ${cleanUsers.length}`);
console.log("Cadre applications: 0 (clean)");
