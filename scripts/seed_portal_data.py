import os, json, time

DATA_DIR = os.path.join(os.getcwd(), 'data', 'portal')
os.makedirs(DATA_DIR, exist_ok=True)

PASSWORD_HASH = "$2a$10$fxy69YPcwXe4LGhjYfxxGOAfh6OHM7wMg87azAu4JEVS0LOVohiqS" # Airbots@2026

# 1. USERS
users = [
    {
        "id": "usr_fac_01",
        "username": "faculty_admin",
        "name": "Dr. Senthil Kumar Selvaraj",
        "email": "senthilkumar_s@vnrvjiet.in",
        "role": "faculty_admin",
        "department": "Electronics & Instrumentation Engineering",
        "year": "Faculty",
        "domain": "Faculty Coordinator & R&D Lead",
        "roll_number": "FAC-EIE-084",
        "phone": "+91 94432 10987",
        "password_hash": PASSWORD_HASH,
        "avatar_url": "/images/airbots-logo-circle.png",
        "created_at": "2025-01-01T00:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "usr_coord_02",
        "username": "lead_coordinator",
        "name": "K. Ritheesh Dath",
        "email": "ritheesh.23071a1039@vnrvjiet.in",
        "role": "student_coordinator",
        "department": "Electronics & Instrumentation Engineering",
        "year": "4th Year",
        "domain": "Core Committee Chair",
        "roll_number": "23071A1039",
        "phone": "+91 96424 09450",
        "password_hash": PASSWORD_HASH,
        "avatar_url": "/images/airbots-logo-circle.png",
        "created_at": "2025-01-01T00:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "usr_lead_03",
        "username": "domain_lead",
        "name": "Y. Yashashree",
        "email": "yashashree.25071a3963@vnrvjiet.in",
        "role": "domain_lead",
        "department": "Robotics & Artificial Intelligence",
        "year": "2nd Year",
        "domain": "Robotics & AI Lead",
        "roll_number": "25071A3963",
        "phone": "+91 90630 78209",
        "password_hash": PASSWORD_HASH,
        "avatar_url": "/images/airbots-logo-circle.png",
        "created_at": "2025-01-10T00:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "usr_member_04",
        "username": "cadre_member",
        "name": "Arjun Sharma",
        "email": "arjun.cadre@vnrvjiet.in",
        "role": "member",
        "department": "Mechanical Engineering",
        "year": "3rd Year",
        "domain": "Mechanical Dynamics & Prototyping",
        "roll_number": "24071A0312",
        "phone": "+91 98480 12345",
        "password_hash": PASSWORD_HASH,
        "avatar_url": "/images/airbots-logo-circle.png",
        "created_at": "2025-02-01T00:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    }
]

with open(os.path.join(DATA_DIR, 'users.json'), 'w', encoding='utf-8') as f:
    json.dump(users, f, indent=2)

# Helper to read extracted text
def read_extracted(filename):
    p = os.path.join('data', 'extracted_docs', filename)
    if os.path.exists(p):
        with open(p, 'r', encoding='utf-8') as fh:
            return fh.read()
    return ""

txt_3d = read_extracted('3D printing AICTE.txt')
txt_rec = read_extracted('AIRBOTS recruitment.txt')
txt_code = read_extracted('Codes.txt')
txt_comm = read_extracted('Committee.txt')
txt_comp = read_extracted('COMPETITIONS.txt')
txt_fin = read_extracted('Finance & Procurement.txt')
txt_res = read_extracted('RESEARCH PAPER.txt')

# 2. INGESTED DOCUMENTS
documents = [
    {
        "id": "DOC-2026-001",
        "title": "AICTE IDEA Lab 3D Printing Service Proposal — 4-DOF Robotic Arm",
        "description": "Formal requisition submitted to The Principal, VNRVJIET requesting lab access and financial grant for 3D printing a 4-DOF robotic arm for IIT Bombay Techfest Zonals. Includes component print duration, filament weights, GST breakdown, and reprint contingency.",
        "category": "projects",
        "tags": ["3D Printing", "AICTE IDEA Lab", "IIT Bombay", "Robotic Arm", "Funding Proposal", "BOM"],
        "min_role": "member",
        "file_name": "3D printing AICTE.docx",
        "file_url": "/assets/docs/originals/3D printing AICTE.docx",
        "file_size": 141194,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_3d,
        "uploader_id": "usr_coord_02",
        "uploader_name": "M. Aishwarya / Student Coordinator",
        "is_official_ingested": True,
        "status": "proposal",
        "created_at": "2026-10-08T10:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-002",
        "title": "AIRBOTS Official Recruitment Tasks Dossier (8 Specialized Domains)",
        "description": "Comprehensive evaluation framework covering Design & UI/UX, Event Management, Embedded Programming, Mechanical & CAD, Electronics & Hardware, Robotics Research, Finance & Procurement, and Troubleshooting.",
        "category": "recruitment",
        "tags": ["Recruitment", "Curriculum", "Evaluation", "Candidate Tasks", "Room B-321"],
        "min_role": "member",
        "file_name": "AIRBOTS recruitment.docx",
        "file_url": "/assets/docs/originals/AIRBOTS recruitment.docx",
        "file_size": 8667,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_rec,
        "uploader_id": "usr_coord_02",
        "uploader_name": "K. Ritheesh Dath",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-09-01T09:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-003",
        "title": "Embedded Microcontroller Firmware Reference — LED & Servo Actuation",
        "description": "Introductory hardware laboratory examples for the Arduino and ESP32 platforms: Builtin LED blinking timing intervals and Servo motor pulse-width angular positioning sweeps using Servo.h.",
        "category": "code",
        "tags": ["Arduino", "ESP32", "Firmware", "Servo Motor", "GPIO", "Code Example"],
        "min_role": "member",
        "file_name": "Codes.docx",
        "file_url": "/assets/docs/originals/Codes.docx",
        "file_size": 103342,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_code,
        "uploader_id": "usr_lead_03",
        "uploader_name": "Y. Yashashree",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-09-25T11:30:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-004",
        "title": "Institutional Proposal — Approval of AIRBOTS Core Committee (2026–27)",
        "description": "Official memorandum addressed to Dr. T. Srinivasa Rao (Dean Student Progression) by Dr. Senthil Kumar Selvaraj nominating K. Ritheesh Dath and Y. Yashashree as the student leadership core. Note: Personal phone numbers and roll numbers are restricted data.",
        "category": "committee",
        "tags": ["Governance", "Charter", "Core Committee", "Dean Approval", "Faculty Mentor", "Restricted Data"],
        "min_role": "member",
        "file_name": "Committee .docx",
        "file_url": "/assets/docs/originals/Committee .docx",
        "file_size": 9575,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_comm,
        "uploader_id": "usr_fac_01",
        "uploader_name": "Dr. Senthil Kumar Selvaraj",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-08-11T14:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-005",
        "title": "National Competition Ledger & Tournament Records (2023–2026)",
        "description": "Authoritative registry of 27 national hackathons, collegiate robotics championships, and autonomous technology showcases, including 1st Place National Championship records at Yukthi, Robotec 2025, and EMERGE 2025.",
        "category": "competitions",
        "tags": ["Tournament Ledger", "Hackathons", "National Titles", "IIT Techfest", "SRM Infinitus", "NIT Surathkal"],
        "min_role": "member",
        "file_name": "COMPETITIONS.docx",
        "file_url": "/assets/docs/originals/COMPETITIONS.docx",
        "file_size": 14545,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_comp,
        "uploader_id": "usr_coord_02",
        "uploader_name": "K. Ritheesh Dath",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-03-01T08:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-006",
        "title": "Local Hardware Sourcing & Procurement Directory — Bachupally / Hyderabad",
        "description": "Strategic component sourcing plan evaluating local vendor accessibility, proximity to Bachupally campus, specialized stock (Arduino, high-current ESCs, planetary motors, sensors), and multi-vendor quotation workflows for competitive readiness.",
        "category": "procurement",
        "tags": ["Procurement", "Vendors", "Suppliers", "BOM Sourcing", "Bachupally", "Hardware Logistics"],
        "min_role": "member",
        "file_name": "Finance & Procurement.docx",
        "file_url": "/assets/docs/originals/Finance & Procurement.docx",
        "file_size": 8828,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_fin,
        "uploader_id": "usr_coord_02",
        "uploader_name": "K. Ritheesh Dath",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-04-15T12:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    },
    {
        "id": "DOC-2026-007",
        "title": "Tactile Perception in Robotics: Multimodal Artificial Skin Systems (SuperTac)",
        "description": "Peer technical review and analytical summary of multimodal electronic skin (e-skin) breakthroughs, focusing on the SuperTac sensor, piezoresistive/piezoelectric sensory matrices, light-field modulation, and AI tactile language models.",
        "category": "research",
        "tags": ["Research Paper", "SuperTac", "Electronic Skin", "Tactile Perception", "AI", "Sensor Networks"],
        "min_role": "member",
        "file_name": "RESEARCH PAPER.docx",
        "file_url": "/assets/docs/originals/RESEARCH PAPER.docx",
        "file_size": 17666,
        "file_type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "extracted_text": txt_res,
        "uploader_id": "usr_lead_03",
        "uploader_name": "Y. Yashashree",
        "is_official_ingested": True,
        "status": "approved",
        "created_at": "2026-01-20T16:00:00.000Z",
        "updated_at": "2026-10-16T00:00:00.000Z"
    }
]

with open(os.path.join(DATA_DIR, 'documents.json'), 'w', encoding='utf-8') as f:
    json.dump(documents, f, indent=2)

# 3. RECRUITMENT TASKS
tasks = [
    {
        "id": "TASK-01-DESIGN",
        "domain_id": "design",
        "domain_name": "Design & UI/UX",
        "title": "Workshop Poster & Official UI/UX Prototyping",
        "description": "Design a promotional poster for a robotics workshop or create a UI concept for the AIRBOTS website preserving the official charcoal & orange palette.",
        "instructions": "1. Poster Design: Design a promotional poster for an autonomous robotics workshop or competition showcase.\n2. Website Design: Create a responsive UI/UX screen in Figma for AIRBOTS preserving the official industrial brand tokens.\n3. Logo Design: Propose vector iconography variations for technical sub-divisions.",
        "deliverables": ["Figma link or high-resolution PNG/PDF export", "Vector source (.fig or .svg)", "Brief design rationale (100-200 words)"],
        "resources": [{"title": "AIRBOTS Brand Guidelines", "url": "/legal"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-02-MGMT",
        "domain_id": "management",
        "domain_name": "Operations & Management",
        "title": "Collegiate Workshop Proposal & 2-Week Robot Build Sprint Timeline",
        "description": "Formulate a comprehensive plan for hosting an inter-college robotics symposium and an actionable 2-week engineering itinerary for tournament readiness.",
        "instructions": "1. Event Proposal: Outline a comprehensive proposal for hosting a robotics workshop (venue, budget, target audience, schedule).\n2. Project Timeline: Create a detailed day-by-day 2-week sprint schedule to build, wire, test, and tune a competition robot.",
        "deliverables": ["Structured PDF or Markdown proposal document", "Gantt chart or tabular 14-day milestone timeline"],
        "resources": [{"title": "VNRVJIET Lab Scheduling Policy", "url": "/legal"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-03-PROG",
        "domain_id": "programming",
        "domain_name": "Embedded Programming",
        "title": "Firmware Development: 2-IR Line Follower Loop & 3-Sensor Obstacle Avoidance",
        "description": "Write and simulate bare-metal / Arduino C++ code for line tracking and non-blocking sensor polling algorithms.",
        "instructions": "1. Microcontroller Program: Write an Arduino/C++ routine for LED pulse modulation and DC/servo motor positioning.\n2. Line Follower Robot (LFR): Implement a discrete control loop using 2 IR sensors with error state handling.\n3. Obstacle Avoidance: Architect the decision-tree / state-machine logic for a differential-drive robot using 3 sensors (Left, Center, Right).",
        "deliverables": ["GitHub repository or .ino / .cpp code files", "Wokwi or Tinkercad simulation link or video demonstration"],
        "resources": [{"title": "Codes.docx Reference", "url": "/assets/docs/originals/Codes.docx"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-04-MECH",
        "domain_id": "mechanical",
        "domain_name": "Mechanical & CAD",
        "title": "3D CAD Chassis Base Modeling & Planetary Gearbox Assembly",
        "description": "Model a competition-grade Line Follower chassis and an operational planetary gear reduction mechanism in SolidWorks / Fusion 360.",
        "instructions": "1. LFR Chassis: Design a lightweight 3D CAD chassis featuring motor mounts, caster slot, sensor bracket, and battery strap retention.\n2. Planetary Gearbox: Model sun, planet, carrier, and ring gear assembly with verified tooth mesh tolerances.\n3. Custom Component: Model any innovative robotic actuator, gripper, or linkage mechanism.",
        "deliverables": ["STEP / STL export files", "Orthographic CAD drawing with dimension callouts", "Rendered 3D preview screenshots"],
        "resources": [{"title": "AICTE 3D Printing Guidelines", "url": "/assets/docs/originals/3D printing AICTE.docx"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-05-ELEC",
        "domain_id": "electronics",
        "domain_name": "Electronics & Hardware",
        "title": "Circuit Schematic & Tinkercad Simulation: Ultrasonic Ranging & Safety Alert",
        "description": "Design breadboard schematics and simulate distance-measurement and audio-visual alerting circuits in Tinkercad.",
        "instructions": "1. Obstacle Avoidance Circuit: Draw the wiring schematic for an obstacle-avoiding vehicle linking 3 ultrasonic/IR sensors to an L298N/TB6612 driver.\n2. Tinkercad Simulation 1: Model an HC-SR04 ultrasonic distance measurement circuit with serial range output.\n3. Tinkercad Simulation 2: Build a safety threshold alarm triggering an active buzzer and LED based on proximity readings.",
        "deliverables": ["Public Tinkercad circuit links", "Schematic diagram (PDF/PNG)", "Component bill of materials (BOM)"],
        "resources": [{"title": "Tinkercad Circuits Portal", "url": "https://www.tinkercad.com"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-06-RES",
        "domain_id": "research",
        "domain_name": "Robotics Research",
        "title": "Technical Literature Review on Advanced Robotic Innovations",
        "description": "Author a concise 2-page IEEE-format technical paper analyzing recent breakthroughs in robotics, artificial skin, or soft actuators.",
        "instructions": "1. Mini Research Paper: Select a recent breakthrough (e.g., multimodal tactile e-skin, neuromorphic vision, biomimetic locomotion) and author a technical survey.\n2. Include Introduction, Technology Overview, Working Principles, Comparative Analysis, and Real-World Applications.\n3. Cite at least 3 verified academic papers.",
        "deliverables": ["PDF document formatted in two-column IEEE style", "References list with valid DOIs"],
        "resources": [{"title": "SuperTac Research Paper Reference", "url": "/assets/docs/originals/RESEARCH PAPER.docx"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-07-PROC",
        "domain_id": "procurement",
        "domain_name": "Finance & Procurement",
        "title": "Local Hardware Vendor Sourcing & Procurement Matrix",
        "description": "Identify and tabulate verified local electronics and robotics suppliers in Hyderabad, evaluating pricing, catalog depth, and transit time to Bachupally.",
        "instructions": "1. Vendor Identification: Research at least 4 local suppliers supplying parts for LFRs, Maze Solvers, or Drones.\n2. Tabulate name, physical address, verified contact number, product focus, and proximity to Bachupally campus.\n3. Detail emergency procurement protocols for last-minute competition repairs.",
        "deliverables": ["Tabular vendor comparison spreadsheet / PDF", "Executive summary of recommended sourcing workflow"],
        "resources": [{"title": "Finance & Procurement Reference", "url": "/assets/docs/originals/Finance & Procurement.docx"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    },
    {
        "id": "TASK-08-QA",
        "domain_id": "troubleshooting",
        "domain_name": "Troubleshooting & QA",
        "title": "Root Cause Analysis: Non-Functional Drive Motor Diagnostics & Hardware Audit",
        "description": "Perform systematic fault-tree isolation on a failure scenario where a robot's left drive motor ceases rotation during proving ground trials.",
        "instructions": "1. Debugging Challenge: Create a step-by-step diagnostic tree for a dead left motor across 4 layers: Physical Wiring, Power Distribution / Battery Voltage, H-Bridge Driver Logic (PWM/Direction), and Microcontroller Firmware/Timer registers.\n2. Component Analysis: Audit the working principles of essential components across an LFR, Maze Solver, or Drone.",
        "deliverables": ["Diagnostic flowchart / fault tree (PDF or image)", "Structured root cause report with multimeter testing steps"],
        "resources": [{"title": "AIRBOTS Lab Safety Standards", "url": "/legal"}],
        "status": "active",
        "created_at": "2026-09-01T00:00:00.000Z"
    }
]

with open(os.path.join(DATA_DIR, 'recruitment_tasks.json'), 'w', encoding='utf-8') as f:
    json.dump(tasks, f, indent=2)

# 4. PROJECTS
projects = [
    {
        "id": "PROJ-AICTE-ARM",
        "title": "4-DOF Robotic Arm with Integrated Competition Gripper",
        "subtitle": "AICTE IDEA Lab Additive Prototyping for IIT Bombay Techfest Zonals",
        "summary": "Custom 4-Degrees-of-Freedom articulated robotic manipulator designed for mounting onto a mobile ground chassis for competition challenges at IIT Bombay Techfest Zonals. Engineered for high rigidity, precision servo actuation, and payload retrieval.",
        "status": "proposal",
        "lead": "M. Aishwarya (Student Coordinator) / Faculty Lead: Dr. Senthil Kumar Selvaraj",
        "division": "Mechanical Dynamics & AICTE IDEA Lab",
        "specs": {
            "Total Printing Duration": "7 hr 25 min (7.4214 hr)",
            "Total Filament Usage": "288.04 grams",
            "Filament Unit Rate": "₹4.00 per gram",
            "3D Printing Unit Rate": "₹150.00 per hour",
            "GST Rate": "18%",
            "Calculated Net Cost": "₹2,673.14",
            "Contingency Allowance": "₹426.86",
            "Total Requested Grant": "₹3,100.00"
        },
        "bom": [
            {"item": "Top Base Component", "qty": 1, "rate": "33m 16s / 19.30g", "estimated_cost": "₹160.37", "notes": "Structural arm mount"},
            {"item": "Bottom Base Component", "qty": 1, "rate": "38m 51s / 24.10g", "estimated_cost": "₹193.53", "notes": "Chassis interface turntable"},
            {"item": "Link 1 Primary Arm Section", "qty": 1, "rate": "1h 15m / 58.96g", "estimated_cost": "₹423.34", "notes": "High-torque shoulder member"},
            {"item": "Ball Bearings Carrier Retainer", "qty": 1, "rate": "12m 46s / 0.96g", "estimated_cost": "₹35.75", "notes": "Precision rotational races"},
            {"item": "Link 2 Forearm + Rotation Base", "qty": 1, "rate": "3h 25m / 133.27g", "estimated_cost": "₹1,045.58", "notes": "Elbow pivot and yaw bracket"},
            {"item": "Competition End-Effector Gripper", "qty": 1, "rate": "1h 20m (1.34h) / 51.45g", "estimated_cost": "₹406.80", "notes": "Object grasping claw"}
        ],
        "cost_summary": {
            "filament_cost": "₹1,152.16 (288.04g @ ₹4/g)",
            "printing_cost": "₹1,113.21 (7.4214hr @ ₹150/hr)",
            "subtotal": "₹2,265.37",
            "gst_18": "₹407.77",
            "contingency": "₹426.86 (reprints & dimensional tuning)",
            "total_requested": "₹3,100.00"
        },
        "documentation_links": [
            {"title": "Original 3D Printing Requisition Letter", "url": "/assets/docs/originals/3D printing AICTE.docx"}
        ],
        "funding_status": "proposal_pending",
        "created_at": "2026-10-08T00:00:00.000Z"
    },
    {
        "id": "PROJ-TITAN-60",
        "title": "TITAN-60 Heavyweight Combat Prototype",
        "subtitle": "60.0 KG National Heavyweight Kinetic Weapon Platform",
        "summary": "Flagship 60-kilogram battle robot engineered with Hardox 500 armor, dual high-current brushless drive, and a 6,500 RPM tungsten carbide drum delivering 14.8 kJ of stored kinetic impact energy.",
        "status": "active_build",
        "lead": "K. Ritheesh Dath",
        "division": "Mechanical & Mechatronics",
        "specs": {
            "Combat Weight": "60.0 kg (National Heavyweight Regulation)",
            "Kinetic Impact Energy": "14.8 kJ",
            "Weapon Drum Speed": "6,500 RPM (Tungsten Teeth)",
            "Armor Material": "Hardox 500 Steel + 7075-T6 Billet Aluminum",
            "Powertrain Inverters": "Dual 24V 120A VESC Motor Controllers",
            "Radio Link": "915 MHz ExpressLRS with telemetry telemetry"
        },
        "documentation_links": [
            {"title": "Fleet Architecture Dossier", "url": "/arsenal"}
        ],
        "funding_status": "approved",
        "created_at": "2025-06-01T00:00:00.000Z"
    },
    {
        "id": "PROJ-AERO-116",
        "title": "Aero-116 Autonomous Tactical Fixed-Wing UAV",
        "subtitle": "1160mm Wingspan Reconnaissance & Telemetry Airframe",
        "summary": "Long-range fixed-wing autonomous aerial surveyor constructed from carbon-reinforced EPO foam. Equipped with ArduPilot RTK GPS autonomy, 4K digital video downlink, and 25km bidirectional telemetry.",
        "status": "completed",
        "lead": "Aerospace Avionics Lead",
        "division": "Avionics & Flight Systems",
        "specs": {
            "Wingspan": "1160 mm",
            "Airspeed Range": "36 km/h Cruise · 88 km/h Sprint",
            "Autopilot": "STM32H7 Dual-Core Flight Controller (ArduPlane)",
            "Operating Ceiling": "350 m AGL",
            "Telemetry Range": "25.0 km Bidirectional",
            "Endurance": "42 Minutes (4S 5200mAh LiPo)"
        },
        "documentation_links": [
            {"title": "UAV Avionics Schematics", "url": "/arsenal"}
        ],
        "funding_status": "approved",
        "created_at": "2025-03-15T00:00:00.000Z"
    },
    {
        "id": "PROJ-LFR-APEX",
        "title": "APEX-3T High-Speed Optical Line Follower",
        "subtitle": "400Hz Discrete PID Optical Ground Solver",
        "summary": "Micro-chassis line racing robot engineered with high-frequency 8-channel infrared reflectance bar, dual coreless DC motors, neodymium downforce magnetics, and discrete fixed-point PID loop execution.",
        "status": "completed",
        "lead": "Y. Yashashree",
        "division": "Embedded Firmware & Controls",
        "specs": {
            "Sensor Bar": "8-Channel Analog IR Reflectance Array",
            "Loop Rate": "400 Hz Discrete Timer1 Interrupt",
            "Chassis": "Custom 1.6mm FR4 Carbon Stiffened PCB",
            "Top Sprint Speed": "3.2 m/s on calibrated test tracks",
            "National Record": "1st Place Champion, Robotec 2025 (Fastest Lap)"
        },
        "documentation_links": [
            {"title": "Firmware & PID Telemetry", "url": "/telemetry"}
        ],
        "funding_status": "approved",
        "created_at": "2025-02-10T00:00:00.000Z"
    }
]

with open(os.path.join(DATA_DIR, 'projects.json'), 'w', encoding='utf-8') as f:
    json.dump(projects, f, indent=2)

# 5. COMPETITIONS
competitions = [
    {"id": "COMP-01", "name": "Yukthi National Level Hackathon", "category": "hackathon", "date": "24th April 2024", "year": 2024, "venue": "BVRIT", "organizer": "BVRIT", "result": "1st Place Champion", "placement_type": "first", "is_verified": True, "highlight": True},
    {"id": "COMP-02", "name": "Robotec 2025 Line Follower Robot Competition", "category": "robotics", "date": "29th March 2024", "year": 2024, "venue": "MLRIT", "organizer": "MLRIT", "result": "1st Place Champion (Fastest Lap)", "placement_type": "first", "is_verified": True, "highlight": True},
    {"id": "COMP-03", "name": "EMERGE 2025 National Level Hackathon", "category": "hackathon", "date": "22nd April 2025", "year": 2025, "venue": "VNRVJIET", "organizer": "VNRVJIET", "result": "1st Place Champion", "placement_type": "first", "is_verified": True, "highlight": True},
    {"id": "COMP-04", "name": "Elan & nVision Sustainable Development Hackathon", "category": "hackathon", "date": "10th–11th January 2025", "year": 2025, "venue": "IIT Hyderabad", "organizer": "IIT Hyderabad", "result": "1st Place Champion", "placement_type": "first", "is_verified": True, "highlight": True},
    {"id": "COMP-05", "name": "Founder’s Arena Pitching Fest", "category": "hackathon", "date": "31st May 2025", "year": 2025, "venue": "WeWork, Hyderabad", "organizer": "Bower School of Entrepreneurship", "result": "2nd Place Runner-Up", "placement_type": "second", "is_verified": True},
    {"id": "COMP-06", "name": "Line Following Robot Competition at Infinitus 2026", "category": "robotics", "date": "25th–28th February 2026", "year": 2026, "venue": "SRM AP", "organizer": "SRM AP", "result": "2nd Place Runner-Up", "placement_type": "second", "is_verified": True},
    {"id": "COMP-07", "name": "Robo Race Competition at Infinitus 2026", "category": "robotics", "date": "25th–28th February 2026", "year": 2026, "venue": "SRM AP", "organizer": "SRM AP", "result": "2nd Place Runner-Up", "placement_type": "second", "is_verified": True},
    {"id": "COMP-08", "name": "Engi 2025 National Level Tech Fest at NITK", "category": "hackathon", "date": "18th–20th October 2024", "year": 2024, "venue": "NIT Surathkal", "organizer": "NIT Surathkal", "result": "National Finalists", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-09", "name": "INNOVATHON 2.0", "category": "hackathon", "date": "29th–30th January 2025", "year": 2025, "venue": "VNRVJIET", "organizer": "VNRVJIET", "result": "Finalists", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-10", "name": "TechXcelerate National Level Hackathon (Goa)", "category": "hackathon", "date": "9th–10th February 2025", "year": 2025, "venue": "BITS Goa", "organizer": "Bharat Varsity", "result": "Finalists", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-11", "name": "TechXcelerate National Level Hackathon (Hyderabad)", "category": "hackathon", "date": "9th–10th October 2024", "year": 2024, "venue": "BITS Pilani Hyderabad", "organizer": "Bharat Varsity", "result": "National Level Winner (10th Place)", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-12", "name": "Elan & nVision Maze Solver Robot Competition", "category": "robotics", "date": "23rd February 2025", "year": 2025, "venue": "IIT Hyderabad", "organizer": "IIT Hyderabad", "result": "4th Position", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-13", "name": "CONVERGENCE Hardware Hackathon", "category": "hackathon", "date": "25th January 2023", "year": 2023, "venue": "VNRVJIET", "organizer": "VNRVJIET", "result": "4th Place", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-14", "name": "Connaissance 2025 Tech Fest (Maze Solving)", "category": "robotics", "date": "5th April 2024", "year": 2024, "venue": "JNTUH", "organizer": "JNTUH", "result": "5th Place", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-15", "name": "NASA Space Apps Hackathon", "category": "hackathon", "date": "1st August 2023", "year": 2023, "venue": "VNRVJIET", "organizer": "NASA Space Apps", "result": "State Level Top 10", "placement_type": "finalist", "is_verified": True},
    {"id": "COMP-16", "name": "SIH 2024 (Smart India Hackathon)", "category": "hackathon", "date": "30th September 2024", "year": 2024, "venue": "VNRVJIET", "organizer": "Government Of India", "result": "Cleared 1st Round", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-17", "name": "Flipkart Grid 6.0 Robotics Division", "category": "robotics", "date": "20th October 2024", "year": 2024, "venue": "Online", "organizer": "Flipkart", "result": "Qualified 1st Round Nationally", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-18", "name": "Quark 2025 Line Follower Robot Competition", "category": "robotics", "date": "9th–10th February 2025", "year": 2025, "venue": "BITS Goa", "organizer": "BITS Goa", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-19", "name": "IOT Sprint Hackathon", "category": "hackathon", "date": "19th–20th October 2023", "year": 2023, "venue": "VNRVJIET", "organizer": "VNRVJIET", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-20", "name": "Hacksavvy National Level Hackathon", "category": "hackathon", "date": "22nd March 2024", "year": 2024, "venue": "MGIT", "organizer": "MGIT", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-21", "name": "Elan & nVision Maze Solver Trial", "category": "robotics", "date": "10th–11th January 2025", "year": 2025, "venue": "IIT Hyderabad", "organizer": "IIT Hyderabad", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-22", "name": "Roboveda 9.0 LFR at Sudhee 2026", "category": "robotics", "date": "17th–18th February 2026", "year": 2026, "venue": "CBIT", "organizer": "CBIT", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-23", "name": "Roboveda 9.0 Robo Race at Sudhee 2026", "category": "robotics", "date": "17th–18th February 2026", "year": 2026, "venue": "CBIT", "organizer": "CBIT", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-24", "name": "Roboveda 9.0 Project Expo at Sudhee 2026", "category": "symposium", "date": "17th–18th February 2026", "year": 2026, "venue": "CBIT", "organizer": "CBIT", "result": "Participation", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-25", "name": "Technoxian World Robotics Championship — Robo Race", "category": "robotics", "date": "9th–11th June 2024", "year": 2024, "venue": "SRM Chennai", "organizer": "Technoxian", "result": "Multi-Track National Deployment", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-26", "name": "Technoxian World Robotics Championship — LFR", "category": "robotics", "date": "9th–11th June 2024", "year": 2024, "venue": "SRM Chennai", "organizer": "Technoxian", "result": "Multi-Track National Deployment", "placement_type": "participant", "is_verified": True},
    {"id": "COMP-27", "name": "Technoxian World Robotics Championship — Drone Rescue", "category": "robotics", "date": "9th–11th June 2024", "year": 2024, "venue": "SRM Chennai", "organizer": "Technoxian", "result": "Multi-Track National Deployment", "placement_type": "participant", "is_verified": True}
]

with open(os.path.join(DATA_DIR, 'competitions.json'), 'w', encoding='utf-8') as f:
    json.dump(competitions, f, indent=2)

# 6. SUPPLIERS
suppliers = [
    {
        "id": "SUPP-01",
        "name": "Hiraa Robotics Pvt. Ltd.",
        "location": "Bowrampet, Hyderabad",
        "phone": "+91 93908 73540",
        "useful_for": "Robotics & project requirements, structural hardware, gearboxes, prototyping modules",
        "category": "Robotics & Hardware Prototyping",
        "priority_tier": 1,
        "priority_label": "Tier 1: Preferred Proximity",
        "rationale": "Located closest to VNRVJIET Bachupally campus (Bowrampet). Offers comprehensive specialized robotics materials with fast in-person pickup."
    },
    {
        "id": "SUPP-02",
        "name": "RoboKreeda",
        "location": "Kondapur, Hyderabad",
        "phone": "+91 73963 72530",
        "useful_for": "Arduino boards, optical/IR sensors, coreless motors, robot chassis kits, line follower parts",
        "category": "Microcontrollers & Actuators",
        "priority_tier": 1,
        "priority_label": "Tier 1: High Specialization",
        "rationale": "High focus on competitive student robotics. Reliable source for LFR sensors, high-RPM DC gear motors, and chassis hardware."
    },
    {
        "id": "SUPP-03",
        "name": "Potential Labs",
        "location": "Kondapur, Hyderabad",
        "phone": "+91 90300 33049",
        "useful_for": "Electronic components, discrete ICs, sensor modules, breadboards, voltage regulators",
        "category": "Semiconductors & Passives",
        "priority_tier": 1,
        "priority_label": "Tier 1: Electronics Depth",
        "rationale": "Deep catalog of discreet semiconductors, power buck converters, and sensor carrier breakouts."
    },
    {
        "id": "SUPP-04",
        "name": "Leap Robots",
        "location": "Kukatpally / JNTU Area, Hyderabad",
        "phone": "+91 80741 43384",
        "useful_for": "Robotics project kits, telemetry transceivers, motor controllers, brackets",
        "category": "Robotics Kits & Mechanical Brackets",
        "priority_tier": 2,
        "priority_label": "Tier 2: Regional Backup",
        "rationale": "Accessible location in Kukatpally near JNTU. Ideal for competitive pricing cross-checks and bulk order quotes."
    },
    {
        "id": "SUPP-05",
        "name": "MIKROBOTIX",
        "location": "Kondapur, Hyderabad",
        "phone": "+91 85550 21685",
        "useful_for": "Robotics and electronics, development boards, sensors",
        "category": "Robotics & Sensor Systems",
        "priority_tier": 2,
        "priority_label": "Tier 2: Alternative Supplier",
        "rationale": "Strong inventory of modern sensor breakouts and robotics accessories."
    },
    {
        "id": "SUPP-06",
        "name": "Balaji Electronics",
        "location": "Bachupally, Hyderabad",
        "phone": "+91 94942 98415",
        "useful_for": "General electronic requirements, soldering consumables, wire spools, connectors, heat-shrink",
        "category": "Consumables & Rapid Bench Spares",
        "priority_tier": 3,
        "priority_label": "Tier 3: Immediate Proximity",
        "rationale": "Located directly in Bachupally right next to college campus. Vital for emergency parts, soldering wire, heat-shrink tubing, and connectors."
    }
]

with open(os.path.join(DATA_DIR, 'suppliers.json'), 'w', encoding='utf-8') as f:
    json.dump(suppliers, f, indent=2)

# 7. ANNOUNCEMENTS
announcements = [
    {
        "id": "ANN-01",
        "title": "AICTE IDEA Lab 3D Printing Workflow — 4-DOF Arm Fabrication",
        "content": "Requisition submitted to Principal VNRVJIET for ₹3,100 grant to fabricate competition robotic arm at ₹150/hr and ₹4/g filament. Fabrication schedule will commence immediately upon grant sanction.",
        "priority": "high",
        "author_id": "usr_coord_02",
        "author_name": "K. Ritheesh Dath",
        "author_role": "Student Coordinator",
        "target_role": "member",
        "pinned": True,
        "created_at": "2026-10-10T09:00:00.000Z"
    },
    {
        "id": "ANN-02",
        "title": "Official Core Committee 2026–27 Ratification Submitted",
        "content": "Faculty Coordinator Dr. Senthil Kumar Selvaraj has submitted the official Core Committee proposal to Dean Student Progression Dr. T. Srinivasa Rao. Committee leads are now coordinating technical workstreams in Room B-321.",
        "priority": "normal",
        "author_id": "usr_fac_01",
        "author_name": "Dr. Senthil Kumar Selvaraj",
        "author_role": "Faculty Coordinator",
        "target_role": "member",
        "pinned": True,
        "created_at": "2026-08-15T11:00:00.000Z"
    },
    {
        "id": "ANN-03",
        "title": "Rolling Recruitment Tasks Active Across 8 Technical Domains",
        "content": "Applicants may select and complete their domain-specific challenges in Design, Management, Firmware, CAD, Electronics, Research, Procurement, or Troubleshooting. Submissions can be uploaded directly via the Portal.",
        "priority": "normal",
        "author_id": "usr_lead_03",
        "author_name": "Y. Yashashree",
        "author_role": "Domain Lead",
        "target_role": "member",
        "pinned": False,
        "created_at": "2026-09-02T10:00:00.000Z"
    }
]

with open(os.path.join(DATA_DIR, 'announcements.json'), 'w', encoding='utf-8') as f:
    json.dump(announcements, f, indent=2)

# Empty stores
with open(os.path.join(DATA_DIR, 'bookmarks.json'), 'w', encoding='utf-8') as f:
    json.dump([], f)

with open(os.path.join(DATA_DIR, 'submissions.json'), 'w', encoding='utf-8') as f:
    json.dump([
        {
            "id": "SUB-01",
            "task_id": "TASK-03-PROG",
            "user_id": "usr_member_04",
            "user_name": "Arjun Sharma",
            "domain_id": "programming",
            "submission_url": "https://github.com/airbots-vnrvjiet/lfr-pid-sample",
            "submission_text": "Completed 400Hz discrete PID routine with dual IR sensor calibration and corner turn compensation.",
            "status": "under_review",
            "feedback": "Code structure is solid. Ensure baud rate is configured to 115200 for telemetry transmission.",
            "reviewer_id": "usr_lead_03",
            "submitted_at": "2026-09-15T14:30:00.000Z",
            "updated_at": "2026-09-16T10:00:00.000Z"
        }
    ], f, indent=2)

with open(os.path.join(DATA_DIR, 'audit_logs.json'), 'w', encoding='utf-8') as f:
    json.dump([
        {
            "id": "AUDIT-001",
            "timestamp": "2026-10-08T10:05:00.000Z",
            "actor_id": "usr_coord_02",
            "actor_name": "K. Ritheesh Dath",
            "actor_role": "student_coordinator",
            "action": "DOCUMENT_INGEST",
            "target_type": "document",
            "target_id": "DOC-2026-001",
            "details": "Ingested AICTE IDEA Lab 3D printing proposal with estimated cost ₹3,100.00."
        },
        {
            "id": "AUDIT-002",
            "timestamp": "2026-08-11T14:05:00.000Z",
            "actor_id": "usr_fac_01",
            "actor_name": "Dr. Senthil Kumar Selvaraj",
            "actor_role": "faculty_admin",
            "action": "COMMITTEE_RATIFY",
            "target_type": "committee",
            "target_id": "COMM-2026-27",
            "details": "Submitted Core Committee 2026-27 proposal letter to Dean Student Progression."
        }
    ], f, indent=2)

print('Successfully seeded all AIRBOTS Portal data in data/portal/*.json!')
