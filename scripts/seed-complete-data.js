const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");

const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Generate valid hashes
const cherryHash = bcrypt.hashSync("cherry@m06", 10);
const standardHash = bcrypt.hashSync("airbots2026", 10);

console.log("CHERRY bcrypt test:", bcrypt.compareSync("cherry@m06", cherryHash));
console.log("AIRBOTS bcrypt test:", bcrypt.compareSync("airbots2026", standardHash));

const completeUsers = [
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
    id: "AB-KNH-1001",
    username: "kakashi_hatake",
    password_hash: standardHash,
    role: "FOUNDRY_LEAD",
    village_affiliation: "Konohagakure",
    ninja_rank: "Special Jonin",
    chakra_nature: "Lightning & Fire (Raiton / Katon)",
    missions_completed: 78,
    club_projects: JSON.stringify([
      "Robo Arena 2.0 Hardox Chassis",
      "ATmega328P Discrete 400Hz PID Loop",
      "Fixed-Wing Autonomous Drone v2"
    ]),
    created_at: "2024-01-15T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-KRI-2003",
    username: "zabuza_kiri",
    password_hash: standardHash,
    role: "ANBU",
    village_affiliation: "Kirigakure",
    ninja_rank: "ANBU Black Ops Commander",
    chakra_nature: "Water (Suiton)",
    missions_completed: 94,
    club_projects: JSON.stringify([
      "Submersible Autonomous ROV Hull",
      "Acoustic Hydrophone Array Sensor",
      "Classified Intrusion Countermeasures"
    ]),
    created_at: "2024-02-01T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-SNA-3002",
    username: "gaara_sabaku",
    password_hash: standardHash,
    role: "FOUNDRY_LEAD",
    village_affiliation: "Sunagakure",
    ninja_rank: "Kazekage / Chief Armor Architect",
    chakra_nature: "Wind & Earth (Futon / Doton)",
    missions_completed: 110,
    club_projects: JSON.stringify([
      "Desert Sandstorm Telemetry Radar",
      "Magnetic Levitating Heavy Armor Prototyping",
      "Titanium Hardox Impact Wedge"
    ]),
    created_at: "2024-02-10T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-KMU-4004",
    username: "darui_storm",
    password_hash: standardHash,
    role: "JONIN",
    village_affiliation: "Kumogakure",
    ninja_rank: "Jonin Vanguard",
    chakra_nature: "Lightning (Raiton)",
    missions_completed: 65,
    club_projects: JSON.stringify([
      "High-Voltage Solid State Switch Array",
      "Brushless Drone ESC Telemetry Line"
    ]),
    created_at: "2024-04-12T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-IWA-5005",
    username: "kurotsuchi_stone",
    password_hash: standardHash,
    role: "JONIN",
    village_affiliation: "Iwagakure",
    ninja_rank: "Jonin Tactician",
    chakra_nature: "Earth (Doton)",
    missions_completed: 52,
    club_projects: JSON.stringify([
      "Heavy Titanium Hardox Impact Wedge",
      "Planetary Gearbox FEA Stress Analyzer"
    ]),
    created_at: "2024-05-20T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-KNH-6006",
    username: "shikamaru_nara",
    password_hash: standardHash,
    role: "JONIN",
    village_affiliation: "Konohagakure",
    ninja_rank: "Chief Strategic Architect",
    chakra_nature: "Shadow (Yin / Earth)",
    missions_completed: 88,
    club_projects: JSON.stringify([
      "Combat Arena Automated Trapdoor Grid",
      "Tournament Match Schedule & Scoring Engine"
    ]),
    created_at: "2024-06-01T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-KNH-7007",
    username: "sasuke_uchihan",
    password_hash: standardHash,
    role: "SHINOBI",
    village_affiliation: "Konohagakure",
    ninja_rank: "Chunin Mechatronics Pilot",
    chakra_nature: "Lightning & Fire (Chidori Core)",
    missions_completed: 34,
    club_projects: JSON.stringify([
      "Raikiri High-RPM Kinetic Spinner",
      "High-Speed Drift Differential"
    ]),
    created_at: "2024-07-15T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-KNH-8008",
    username: "neji_hyuga",
    password_hash: standardHash,
    role: "CHUNIN",
    village_affiliation: "Konohagakure",
    ninja_rank: "Chunin Optical Sensor Lead",
    chakra_nature: "Wind (Byakugan Vision Sensor)",
    missions_completed: 46,
    club_projects: JSON.stringify([
      "360-Degree LiDAR Blindspot Eliminator",
      "Real-time Object Detection Pipeline"
    ]),
    created_at: "2024-08-01T00:00:00.000Z",
    updated_at: new Date().toISOString()
  },
  {
    id: "AB-25071A66",
    username: "sidhartha_reddy_bandi",
    password_hash: standardHash,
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
  JSON.stringify(completeUsers, null, 2),
  "utf-8"
);
console.log(`Seeded ${completeUsers.length} complete users into users_store.json`);

const completeApplications = [
  {
    id: "app_knh_901",
    fullName: "Aryan Varma",
    studentId: "23071A04B2",
    email: "aryan.v@vnrvjiet.in",
    domain: "MECHANICAL KINEMATICS & CNC FABRICATION",
    statement: "I have 2 years of experience with SolidWorks and Fusion 360, designing planetary reduction gearboxes and impact-absorbing titanium wedges for 30kg combat bots. Keen to fabricate chassis components for the Robo Arena 2.0 national league.",
    status: "PENDING",
    created_at: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: "app_knh_902",
    fullName: "Pooja Deshmukh",
    studentId: "24071A12F8",
    email: "pooja.d@vnrvjiet.in",
    domain: "EMBEDDED FIRMWARE & ATMEGA PID LOOPS",
    statement: "Built discrete 400Hz cascade PID controller on STM32F401 for brushless gimbal stabilization. Experienced with CAN-bus communication, low-level FreeRTOS tasks, and optical encoder interrupts.",
    status: "PENDING",
    created_at: new Date(Date.now() - 3600000 * 18).toISOString()
  },
  {
    id: "app_knh_903",
    fullName: "Kiran Kumar",
    studentId: "22071A0512",
    email: "kiran.k@vnrvjiet.in",
    domain: "AUTONOMOUS NAVIGATION & COMPUTER VISION",
    statement: "Developed ROS2 Nav2 pipeline with Intel RealSense D435i for real-time obstacle avoidance in dynamic combat arenas. Published collegiate research paper on visual odometry in GPS-denied indoor environments.",
    status: "APPROVED",
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    reviewed_by: "CHERRY"
  },
  {
    id: "app_knh_904",
    fullName: "Rohan Sen",
    studentId: "23071A1024",
    email: "rohan.s@vnrvjiet.in",
    domain: "AVIONICS & UAV FLIGHT CONTROLS",
    statement: "Custom fixed-wing UAV telemetry builder using ArduPilot and telemetry transceivers. Tuned extended Kalman filters for turbulent wind compensation in the Varsity Flight Corps.",
    status: "APPROVED",
    created_at: new Date(Date.now() - 3600000 * 72).toISOString(),
    reviewed_by: "kakashi_hatake"
  },
  {
    id: "app_knh_905",
    fullName: "Venkatesh Rao",
    studentId: "25071A0289",
    email: "venkat.r@vnrvjiet.in",
    domain: "POWER ELECTRONICS & HIGH-CURRENT DISTRIBUTION",
    statement: "Designed custom 6S 50A MOSFET power distribution board with overcurrent latching protection and telemetry shunt resistors. Ready to manage battery safety in Room B-321.",
    status: "REJECTED",
    created_at: new Date(Date.now() - 3600000 * 96).toISOString(),
    reviewed_by: "CHERRY"
  }
];

fs.writeFileSync(
  path.join(dataDir, "cadre_applications.json"),
  JSON.stringify(completeApplications, null, 2),
  "utf-8"
);
console.log(`Seeded ${completeApplications.length} Cadre applications into cadre_applications.json`);
