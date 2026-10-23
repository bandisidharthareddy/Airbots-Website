"use client";

import React from "react";

interface VectorSchematicProps {
  vesselId: string;
}

interface SchematicIds {
  arrowStartId: string;
  arrowEndId: string;
  coralStartId: string;
  coralEndId: string;
}

const SchematicIdsContext = React.createContext<SchematicIds>({
  arrowStartId: "dim-arrow-start",
  arrowEndId: "dim-arrow-end",
  coralStartId: "dim-coral-start",
  coralEndId: "dim-coral-end",
});

const useSchematicIds = () => React.useContext(SchematicIdsContext);

export default function VectorSchematic({ vesselId }: VectorSchematicProps) {
  const rawId = React.useId();
  const uid = rawId.replace(/:/g, "_");
  const arrowStartId = `dim-arrow-start-${uid}`;
  const arrowEndId = `dim-arrow-end-${uid}`;
  const coralStartId = `dim-coral-start-${uid}`;
  const coralEndId = `dim-coral-end-${uid}`;
  const gridSubId = `cad-grid-sub-${uid}`;
  const gridMainId = `cad-grid-main-${uid}`;

  return (
    <div className="w-full h-full relative bg-[#0d1114] select-none flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full max-h-full max-w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Technical Arrow Markers */}
          <marker
            id={arrowStartId}
            viewBox="0 0 10 10"
            refX="3"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 10 2 L 0 5 L 10 8 z" fill="#8bd7d2" />
          </marker>
          <marker
            id={arrowEndId}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#8bd7d2" />
          </marker>

          <marker
            id={coralStartId}
            viewBox="0 0 10 10"
            refX="3"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 10 2 L 0 5 L 10 8 z" fill="#e05638" />
          </marker>
          <marker
            id={coralEndId}
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 2 L 10 5 L 0 8 z" fill="#e05638" />
          </marker>

          {/* Blueprint Orthographic Grid Patterns */}
          <pattern id={gridSubId} width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#14181c" strokeWidth="0.5" />
          </pattern>
          <pattern id={gridMainId} width="40" height="40" patternUnits="userSpaceOnUse">
            <rect width="40" height="40" fill={`url(#${gridSubId})`} />
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1d232a" strokeWidth="0.8" />
          </pattern>
        </defs>

        {/* Blueprint Canvas Background */}
        <rect width="800" height="500" fill="#0d1114" />
        <rect width="800" height="500" fill={`url(#${gridMainId})`} />

        {/* Architectural Border & Registration Frame */}
        <rect x="16" y="16" width="768" height="468" stroke="#22262a" strokeWidth="1" fill="none" />
        <rect x="22" y="22" width="756" height="456" stroke="#1a2026" strokeWidth="0.6" fill="none" />

        {/* Registration Marks (+) */}
        {[
          { x: 22, y: 22 },
          { x: 778, y: 22 },
          { x: 22, y: 478 },
          { x: 778, y: 478 },
          { x: 400, y: 22 },
          { x: 400, y: 478 },
          { x: 22, y: 250 },
          { x: 778, y: 250 },
        ].map((pt, i) => (
          <g key={i} stroke="#3b424a" strokeWidth="1">
            <line x1={pt.x - 5} y1={pt.y} x2={pt.x + 5} y2={pt.y} />
            <line x1={pt.x} y1={pt.y - 5} x2={pt.x} y2={pt.y + 5} />
          </g>
        ))}

        {/* Top-Right CAD Header Metadata */}
        <g
          style={{ fontFamily: "var(--font-space-mono), monospace" }}
          textAnchor="end"
        >
          <text x="764" y="40" fontSize="9.5" fill="#8bd7d2" fontWeight="600" letterSpacing="0.12em">
            FOUNDRY B-321 // CAD ORTHOGRAPHIC
          </text>
          <text x="764" y="53" fontSize="8" fill="#9ca3af" letterSpacing="0.08em">
            PROJECTION: 3RD ANGLE [⌖]
          </text>
        </g>

        {/* Dynamic Vessel Blueprint Rendering */}
        <SchematicIdsContext.Provider value={{ arrowStartId, arrowEndId, coralStartId, coralEndId }}>
          {vesselId === "01" && <AeroSchematic />}
          {vesselId === "02" && <TitanSchematic />}
          {vesselId === "03" && <ApexSchematic />}
          {vesselId === "04" && <VanguardSchematic />}
        </SchematicIdsContext.Provider>

        {/* Technical Title Block in Lower Right */}
        <TitleBlock vesselId={vesselId} />
      </svg>
    </div>
  );
}

// --------------------------------------------------------------------------
// Title Block Component
// --------------------------------------------------------------------------
function TitleBlock({ vesselId }: { vesselId: string }) {
  const meta: Record<string, { dwg: string; name: string; scale: string; tol: string }> = {
    "01": { dwg: "DWG-ARM-4DOF", name: "4-DOF ROBOTIC ARM (AICTE)", scale: "1:4", tol: "±0.20 MM" },
    "02": { dwg: "DWG-LFR-SPEC", name: "PRECISION LFR TRACKER", scale: "1:2", tol: "±0.10 MM" },
    "03": { dwg: "DWG-RACE-01", name: "ROBO RACE SPRINT VEHICLE", scale: "1:5", tol: "±0.25 MM" },
    "04": { dwg: "DWG-MAZE-01", name: "AUTONOMOUS MAZE SOLVER", scale: "1:3", tol: "±0.15 MM" },
  };

  const current = meta[vesselId] || meta["01"];

  return (
    <g
      transform="translate(560, 415)"
      style={{ fontFamily: "var(--font-space-mono), monospace" }}
    >
      <rect x="0" y="0" width="216" height="61" fill="#0d1114" stroke="#22262a" strokeWidth="1" />
      <line x1="0" y1="20" x2="216" y2="20" stroke="#22262a" strokeWidth="0.8" />
      <line x1="0" y1="40" x2="216" y2="40" stroke="#22262a" strokeWidth="0.8" />
      <line x1="110" y1="0" x2="110" y2="61" stroke="#22262a" strokeWidth="0.8" />

      {/* Row 1 */}
      <text x="8" y="14" fontSize="8" fill="#8bd7d2" fontWeight="bold">
        {current.dwg}
      </text>
      <text x="118" y="14" fontSize="8" fill="#9ca3af">
        REV: 3.2.0
      </text>

      {/* Row 2 */}
      <text x="8" y="34" fontSize="8" fill="#9ca3af">
        SCALE: {current.scale}
      </text>
      <text x="118" y="34" fontSize="8" fill="#9ca3af">
        TOL: {current.tol}
      </text>

      {/* Row 3 */}
      <text x="8" y="53" fontSize="8.5" fill="#e05638" fontWeight="bold">
        {current.name}
      </text>
      <text x="118" y="53" fontSize="8" fill="#8bd7d2">
        ROOM B-321
      </text>
    </g>
  );
}

// --------------------------------------------------------------------------
// Vessel 01: AERO-116 Fixed-Wing UAV Schematic
// --------------------------------------------------------------------------
function AeroSchematic() {
  const { arrowStartId, arrowEndId } = useSchematicIds();
  const fontStyle = { fontFamily: "var(--font-space-mono), monospace" };

  return (
    <g id="schematic-aero-116">
      {/* Fuselage Centerline (CL) */}
      <line
        x1="400"
        y1="55"
        x2="400"
        y2="425"
        stroke="#8bd7d2"
        strokeWidth="0.8"
        strokeDasharray="8 4 2 4"
        opacity="0.45"
      />
      <text x="406" y="65" fontSize="7.5" fill="#8bd7d2" opacity="0.6" style={fontStyle}>
        CL 840.0 MM
      </text>

      {/* Internal Wing Spars (Carbon Fiber Tube) */}
      <line
        x1="90"
        y1="205"
        x2="710"
        y2="205"
        stroke="#8bd7d2"
        strokeWidth="1"
        strokeDasharray="4 2"
        opacity="0.7"
      />
      <line
        x1="130"
        y1="230"
        x2="670"
        y2="230"
        stroke="#8bd7d2"
        strokeWidth="0.75"
        strokeDasharray="3 3"
        opacity="0.4"
      />

      {/* Main Wing Planform */}
      {/* Left Wing */}
      <path
        d="M 388 175 L 85 190 C 78 191 75 197 76 205 L 82 235 C 84 240 88 242 94 241 L 388 252 Z"
        stroke="#8bd7d2"
        strokeWidth="1.5"
        fill="#8bd7d2"
        fillOpacity="0.04"
      />
      {/* Right Wing */}
      <path
        d="M 412 175 L 715 190 C 722 191 725 197 724 205 L 718 235 C 716 240 712 242 706 241 L 412 252 Z"
        stroke="#8bd7d2"
        strokeWidth="1.5"
        fill="#8bd7d2"
        fillOpacity="0.04"
      />

      {/* Left Aileron Control Surface */}
      <rect
        x="105"
        y="226"
        width="160"
        height="16"
        rx="2"
        stroke="#8bd7d2"
        strokeWidth="1.2"
        strokeDasharray="4 2"
        fill="#8bd7d2"
        fillOpacity="0.08"
      />
      {/* Left Aileron Ticks */}
      <line x1="145" y1="226" x2="145" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />
      <line x1="185" y1="226" x2="185" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />
      <line x1="225" y1="226" x2="225" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />

      {/* Right Aileron Control Surface */}
      <rect
        x="535"
        y="226"
        width="160"
        height="16"
        rx="2"
        stroke="#8bd7d2"
        strokeWidth="1.2"
        strokeDasharray="4 2"
        fill="#8bd7d2"
        fillOpacity="0.08"
      />
      {/* Right Aileron Ticks */}
      <line x1="575" y1="226" x2="575" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />
      <line x1="615" y1="226" x2="615" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />
      <line x1="655" y1="226" x2="655" y2="242" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />

      {/* Fuselage Outline */}
      <path
        d="M 400 78
           C 392 78 386 95 386 125
           L 386 175
           L 386 265
           C 386 315 393 370 395 395
           L 400 405
           L 405 395
           C 407 370 414 315 414 265
           L 414 175
           L 414 125
           C 414 95 408 78 400 78 Z"
        stroke="#8bd7d2"
        strokeWidth="1.5"
        fill="#0d1114"
      />

      {/* Motor & Folding Propeller at Nose */}
      <circle cx="400" cy="80" r="8" stroke="#8bd7d2" strokeWidth="1.2" fill="#131619" />
      <path
        d="M 335 80 C 360 74 388 78 400 80 C 412 78 440 74 465 80 C 440 86 412 82 400 80 C 388 82 360 86 335 80 Z"
        stroke="#8bd7d2"
        strokeWidth="1"
        fill="#8bd7d2"
        fillOpacity="0.12"
      />

      {/* Internal Avionics Bay & Flight Controller */}
      <rect
        x="391"
        y="145"
        width="18"
        height="50"
        rx="2"
        stroke="#8bd7d2"
        strokeWidth="1"
        strokeDasharray="3 2"
        fill="#8bd7d2"
        fillOpacity="0.15"
      />
      <circle cx="400" cy="155" r="2.5" fill="#8bd7d2" />
      <circle cx="400" cy="180" r="2.5" fill="#8bd7d2" />

      {/* Horizontal Stabilizer & Elevators */}
      <path
        d="M 330 380 L 400 375 L 470 380 L 465 405 L 400 400 L 335 405 Z"
        stroke="#8bd7d2"
        strokeWidth="1.2"
        fill="#8bd7d2"
        fillOpacity="0.05"
      />
      <line x1="340" y1="395" x2="395" y2="392" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="405" y1="392" x2="460" y2="395" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />

      {/* Optical Gimbal Bay Circle */}
      <circle cx="400" cy="115" r="7" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="400" cy="115" r="3" stroke="#8bd7d2" strokeWidth="0.8" />

      {/* Center of Gravity (CG) Datum Mark */}
      <g transform="translate(400, 218)">
        <circle cx="0" cy="0" r="9" stroke="#e05638" strokeWidth="1.2" fill="#e05638" fillOpacity="0.1" />
        <circle cx="0" cy="0" r="4" stroke="#e05638" strokeWidth="1" fill="#e05638" fillOpacity="0.4" />
        <line x1="-14" y1="0" x2="14" y2="0" stroke="#e05638" strokeWidth="1.2" />
        <line x1="0" y1="-14" x2="0" y2="14" stroke="#e05638" strokeWidth="1.2" />
      </g>

      {/* Dimension Lines & Callouts */}
      {/* 1160mm Wingspan Dimension */}
      <g style={fontStyle}>
        <line x1="76" y1="185" x2="76" y2="115" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="724" y1="185" x2="724" y2="115" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="82"
          y1="122"
          x2="718"
          y2="122"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="330" y="112" width="140" height="20" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="400" y="126" fontSize="9" fill="#8bd7d2" fontWeight="bold" textAnchor="middle">
          1160.0 MM WINGSPAN
        </text>
      </g>

      {/* Fuselage Length Dimension */}
      <g style={fontStyle}>
        <line x1="416" y1="78" x2="752" y2="78" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="416" y1="405" x2="752" y2="405" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="748"
          y1="84"
          x2="748"
          y2="399"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="702" y="240" width="92" height="18" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="748" y="252" fontSize="8" fill="#8bd7d2" textAnchor="middle">
          840.0 MM OAL
        </text>
      </g>

      {/* Technical Annotation Callouts with Leader Lines */}
      <g style={fontStyle} fontSize="8">
        {/* Motor Callout */}
        <polyline points="335,80 300,70 230,70" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="335" cy="80" r="2" fill="#8bd7d2" />
        <text x="225" y="66" fill="#8bd7d2" textAnchor="end">
          A2212 1400KV MOTOR // 10x4.5 PROP
        </text>

        {/* Avionics Bay Callout */}
        <polyline points="391,165 320,165 240,165" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="391" cy="165" r="2" fill="#8bd7d2" />
        <text x="235" y="161" fill="#8bd7d2" textAnchor="end">
          AVIONICS: MATEK F405-WTE
        </text>
        <text x="235" y="172" fill="#9ca3af" textAnchor="end">
          RTK GNSS / ARDUPILOT 4.4
        </text>

        {/* Left Aileron Callout */}
        <polyline points="180,242 180,285 220,285" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="180" cy="242" r="2" fill="#8bd7d2" />
        <text x="226" y="283" fill="#8bd7d2">
          AILERON L (±20° DEFLECTION)
        </text>
        <text x="226" y="293" fill="#9ca3af">
          TORQUE ROD LINKAGE
        </text>

        {/* CG Datum Callout */}
        <polyline points="400,227 400,270 435,270" stroke="#e05638" strokeWidth="0.8" fill="none" />
        <circle cx="400" cy="227" r="2" fill="#e05638" />
        <text x="442" y="267" fill="#e05638" fontWeight="bold">
          CG DATUM A
        </text>
        <text x="442" y="278" fill="#e05638">
          X: +182.4 MM FROM DATUM 0
        </text>

        {/* Aspect Ratio & Wing Spec Callout */}
        <polyline points="635,210 660,165 720,165" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="635" cy="210" r="2" fill="#8bd7d2" />
        <text x="720" y="155" fill="#8bd7d2" textAnchor="end">
          CHORD: 152.0 MM // AR: 7.8
        </text>
        <text x="720" y="165" fill="#9ca3af" textAnchor="end">
          CARBON SPAR 10MM TUBE
        </text>
      </g>
    </g>
  );
}

// --------------------------------------------------------------------------
// Vessel 02: TITAN-60 Combat Bot Schematic
// --------------------------------------------------------------------------
function TitanSchematic() {
  const { arrowStartId, arrowEndId, coralEndId } = useSchematicIds();
  const fontStyle = { fontFamily: "var(--font-space-mono), monospace" };

  return (
    <g id="schematic-titan-60">
      {/* Chassis Centerline */}
      <line
        x1="400"
        y1="55"
        x2="400"
        y2="425"
        stroke="#8bd7d2"
        strokeWidth="0.8"
        strokeDasharray="8 4 2 4"
        opacity="0.45"
      />
      <text x="406" y="65" fontSize="7.5" fill="#8bd7d2" opacity="0.6" style={fontStyle}>
        CL CHASSIS
      </text>

      {/* Main Monolithic Chassis Plate (Hardox AR500) */}
      <path
        d="M 230 150
           L 320 120
           L 480 120
           L 570 150
           L 570 375
           L 230 375 Z"
        stroke="#8bd7d2"
        strokeWidth="1.6"
        fill="#8bd7d2"
        fillOpacity="0.05"
      />

      {/* Front Wedge Sloped Faces (32° Deflection Angle) */}
      <path
        d="M 230 150 L 320 120 L 320 165 L 230 165 Z"
        stroke="#8bd7d2"
        strokeWidth="1.2"
        fill="#8bd7d2"
        fillOpacity="0.1"
      />
      <path
        d="M 570 150 L 480 120 L 480 165 L 570 165 Z"
        stroke="#8bd7d2"
        strokeWidth="1.2"
        fill="#8bd7d2"
        fillOpacity="0.1"
      />

      {/* 32° Deflection Arc Annotation */}
      <path
        d="M 270 165 A 40 40 0 0 1 295 130"
        stroke="#e05638"
        strokeWidth="1"
        fill="none"
        strokeDasharray="2 2"
      />
      <text x="282" y="180" fontSize="8" fill="#e05638" fontWeight="bold" style={fontStyle}>
        32.0° ANGLE
      </text>

      {/* Heavy Tungsten Drum Spinner Cylinder */}
      <g transform="translate(325, 95)">
        {/* Drum Body */}
        <rect
          x="0"
          y="0"
          width="150"
          height="45"
          rx="4"
          stroke="#8bd7d2"
          strokeWidth="1.6"
          fill="#131619"
        />
        {/* Machined Flutes on Drum */}
        <line x1="25" y1="0" x2="25" y2="45" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="50" y1="0" x2="50" y2="45" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="75" y1="0" x2="75" y2="45" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="100" y1="0" x2="100" y2="45" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />
        <line x1="125" y1="0" x2="125" y2="45" stroke="#8bd7d2" strokeWidth="1" strokeDasharray="3 2" />

        {/* Tungsten Single Tooth Striking Bar */}
        <rect
          x="62"
          y="-8"
          width="26"
          height="12"
          rx="2"
          stroke="#e05638"
          strokeWidth="1.4"
          fill="#e05638"
          fillOpacity="0.3"
        />
        {/* Rotation Dynamic Indicator */}
        <path
          d="M 75 -12 A 45 45 0 0 1 120 10"
          stroke="#e05638"
          strokeWidth="1"
          markerEnd={`url(#${coralEndId})`}
          fill="none"
        />
        <text x="125" y="8" fontSize="7.5" fill="#e05638" fontWeight="bold" style={fontStyle}>
          6500 RPM
        </text>

        {/* Drum Axle & Bearings */}
        <circle cx="75" cy="22.5" r="7" stroke="#8bd7d2" strokeWidth="1" fill="#0d1114" />
        <circle cx="75" cy="22.5" r="3" fill="#8bd7d2" />
      </g>

      {/* Left Drive Module & Billet Wheel */}
      <g transform="translate(182, 235)">
        {/* Outer Wheel Tire */}
        <rect
          x="0"
          y="0"
          width="42"
          height="125"
          rx="5"
          stroke="#8bd7d2"
          strokeWidth="1.5"
          fill="#131619"
        />
        {/* Knurled Tread Pattern Ticks */}
        {[15, 30, 45, 60, 75, 90, 105].map((yVal, idx) => (
          <line
            key={idx}
            x1="0"
            y1={yVal}
            x2="42"
            y2={yVal}
            stroke="#8bd7d2"
            strokeWidth="0.8"
            opacity="0.6"
          />
        ))}
        {/* Planetary Gearbox Box */}
        <rect
          x="42"
          y="35"
          width="24"
          height="55"
          stroke="#8bd7d2"
          strokeWidth="1"
          strokeDasharray="3 2"
          fill="#8bd7d2"
          fillOpacity="0.1"
        />
      </g>

      {/* Right Drive Module & Billet Wheel */}
      <g transform="translate(576, 235)">
        {/* Planetary Gearbox Box */}
        <rect
          x="-24"
          y="35"
          width="24"
          height="55"
          stroke="#8bd7d2"
          strokeWidth="1"
          strokeDasharray="3 2"
          fill="#8bd7d2"
          fillOpacity="0.1"
        />
        {/* Outer Wheel Tire */}
        <rect
          x="0"
          y="0"
          width="42"
          height="125"
          rx="5"
          stroke="#8bd7d2"
          strokeWidth="1.5"
          fill="#131619"
        />
        {/* Knurled Tread Pattern Ticks */}
        {[15, 30, 45, 60, 75, 90, 105].map((yVal, idx) => (
          <line
            key={idx}
            x1="0"
            y1={yVal}
            x2="42"
            y2={yVal}
            stroke="#8bd7d2"
            strokeWidth="0.8"
            opacity="0.6"
          />
        ))}
      </g>

      {/* Weapon Motor & HTD 5M Toothed Belt Drive */}
      <g transform="translate(345, 175)">
        {/* 6374 Weapon Motor Housing */}
        <rect
          x="65"
          y="0"
          width="48"
          height="45"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#8bd7d2"
          fillOpacity="0.1"
        />
        <circle cx="89" cy="22.5" r="14" stroke="#8bd7d2" strokeWidth="0.8" />
        <circle cx="89" cy="22.5" r="5" fill="#8bd7d2" />

        {/* Belt Path to Drum Pulley */}
        <path
          d="M 65 12 L -5 -35 M 65 33 L -5 -15"
          stroke="#8bd7d2"
          strokeWidth="1"
          strokeDasharray="4 2"
        />
      </g>

      {/* Center Electronics & Battery Bay */}
      <g transform="translate(290, 240)">
        {/* Dual VESC 6.70 Box */}
        <rect
          x="0"
          y="0"
          width="100"
          height="46"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1"
          strokeDasharray="3 2"
          fill="#8bd7d2"
          fillOpacity="0.08"
        />
        <text x="12" y="27" fontSize="7.5" fill="#8bd7d2" style={fontStyle}>
          DUAL VESC 6.70
        </text>

        {/* 6S 3300mAh LiPo Battery Enclosure */}
        <rect
          x="0"
          y="56"
          width="220"
          height="55"
          rx="4"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />
        <text x="15" y="88" fontSize="8" fill="#9ca3af" style={fontStyle}>
          6S 3300mAh 100C LiPo // 200A PEAK
        </text>
      </g>

      {/* Low CG Datum Mark */}
      <g transform="translate(400, 260)">
        <circle cx="0" cy="0" r="8" stroke="#e05638" strokeWidth="1.2" fill="#e05638" fillOpacity="0.1" />
        <circle cx="0" cy="0" r="3" stroke="#e05638" strokeWidth="1" fill="#e05638" fillOpacity="0.4" />
        <line x1="-12" y1="0" x2="12" y2="0" stroke="#e05638" strokeWidth="1.2" />
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#e05638" strokeWidth="1.2" />
      </g>

      {/* Dimension Lines */}
      {/* 440mm Chassis Width */}
      <g style={fontStyle}>
        <line x1="182" y1="230" x2="182" y2="65" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="618" y1="230" x2="618" y2="65" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="188"
          y1="72"
          x2="612"
          y2="72"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="330" y="62" width="140" height="20" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="400" y="76" fontSize="9" fill="#8bd7d2" fontWeight="bold" textAnchor="middle">
          440.0 MM OVERALL WIDTH
        </text>
      </g>

      {/* 380mm Length Dimension */}
      <g style={fontStyle}>
        <line x1="570" y1="95" x2="685" y2="95" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="570" y1="375" x2="685" y2="375" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="680"
          y1="101"
          x2="680"
          y2="369"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="635" y="225" width="90" height="18" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="680" y="237" fontSize="8" fill="#8bd7d2" textAnchor="middle">
          380.0 MM OAL
        </text>
      </g>

      {/* Technical Leader Callouts */}
      <g style={fontStyle} fontSize="8">
        {/* Drum Callout */}
        <polyline points="400,95 400,45 480,45" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="400" cy="95" r="2" fill="#8bd7d2" />
        <text x="486" y="43" fill="#8bd7d2" fontWeight="bold">
          TUNGSTEN DRUM CYLINDER Ø110MM
        </text>
        <text x="486" y="54" fill="#9ca3af">
          6500 RPM // 3.2 kJ KINETIC ENERGY
        </text>

        {/* Armor Plate Callout */}
        <polyline points="245,155 190,155 130,155" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="245" cy="155" r="2" fill="#8bd7d2" />
        <text x="125" y="151" fill="#8bd7d2" textAnchor="end">
          4.0 MM HARDOX AR500
        </text>
        <text x="125" y="162" fill="#9ca3af" textAnchor="end">
          LASER-CUT MONOLITHIC CHASSIS
        </text>

        {/* Dual Drive Axles Callout */}
        <polyline points="182,310 135,310 90,310" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="182" cy="310" r="2" fill="#8bd7d2" />
        <text x="85" y="306" fill="#8bd7d2" textAnchor="end">
          DUAL DRIVE AXLES // 18.4 Nm
        </text>
        <text x="85" y="317" fill="#9ca3af" textAnchor="end">
          5:1 PLANETARY // BILLET KNURLED
        </text>

        {/* CG Datum Callout */}
        <polyline points="400,268 400,300 445,300" stroke="#e05638" strokeWidth="0.8" fill="none" />
        <circle cx="400" cy="268" r="2" fill="#e05638" />
        <text x="452" y="298" fill="#e05638" fontWeight="bold">
          DATUM W-1 (CG)
        </text>
        <text x="452" y="308" fill="#e05638">
          ANTI-INVERSION BALANCE
        </text>
      </g>
    </g>
  );
}

// --------------------------------------------------------------------------
// Vessel 03: APEX-3T Discrete 400Hz Optical Line Solver Schematic
// --------------------------------------------------------------------------
function ApexSchematic() {
  const { arrowStartId, arrowEndId } = useSchematicIds();
  const fontStyle = { fontFamily: "var(--font-space-mono), monospace" };

  return (
    <g id="schematic-apex-3t">
      {/* Chassis Centerline */}
      <line
        x1="400"
        y1="55"
        x2="400"
        y2="425"
        stroke="#8bd7d2"
        strokeWidth="0.8"
        strokeDasharray="8 4 2 4"
        opacity="0.45"
      />
      <text x="406" y="65" fontSize="7.5" fill="#8bd7d2" opacity="0.6" style={fontStyle}>
        CL TRACKER AXIS
      </text>

      {/* Lightweight Carbon Unibody PCB Chassis Contour */}
      <path
        d="M 400 90
           C 350 90 285 105 270 120
           L 290 190
           C 310 220 315 260 310 320
           L 300 375
           L 500 375
           L 490 320
           C 485 260 490 220 510 190
           L 530 120
           C 515 105 450 90 400 90 Z"
        stroke="#8bd7d2"
        strokeWidth="1.6"
        fill="#8bd7d2"
        fillOpacity="0.04"
      />

      {/* Front 8-Channel Optical Reflection Array (QTR-8RC) */}
      <g transform="translate(280, 105)">
        {/* Sensor Bar Substrate */}
        <rect
          x="0"
          y="0"
          width="240"
          height="24"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />

        {/* 8 Discrete Optical Channels spaced at 9.52mm pitch (28px in CAD) */}
        {[
          { ch: "0", x: 18 },
          { ch: "1", x: 46 },
          { ch: "2", x: 74 },
          { ch: "3", x: 102 },
          { ch: "4", x: 138 },
          { ch: "5", x: 166 },
          { ch: "6", x: 194 },
          { ch: "7", x: 222 },
        ].map((sensor) => (
          <g key={sensor.ch} transform={`translate(${sensor.x - 7}, 4)`}>
            <rect
              x="0"
              y="0"
              width="14"
              height="16"
              rx="1.5"
              stroke="#8bd7d2"
              strokeWidth="0.8"
              fill="#0d1114"
            />
            {/* Photodiode / IR emitter split */}
            <circle cx="4" cy="8" r="2" fill="#8bd7d2" />
            <circle cx="10" cy="8" r="2" fill="#e05638" />
            <text x="7" y="24" fontSize="6" fill="#8bd7d2" opacity="0.8" textAnchor="middle" style={fontStyle}>
              {sensor.ch}
            </text>
          </g>
        ))}
      </g>

      {/* Front Low-Friction Ball Caster Guide */}
      <circle cx="400" cy="155" r="7" stroke="#8bd7d2" strokeWidth="1" fill="#131619" />
      <circle cx="400" cy="155" r="3.5" fill="#8bd7d2" />

      {/* Central Microcontroller Package (ATmega328P TQFP-32) */}
      <g transform="translate(376, 205)">
        <rect
          x="0"
          y="0"
          width="48"
          height="48"
          rx="2"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />
        {/* TQFP Pins along 4 edges */}
        {[-4, 48].map((yOffset, i) =>
          [8, 16, 24, 32, 40].map((xVal, j) => (
            <line
              key={`${i}-${j}`}
              x1={xVal}
              y1={yOffset}
              x2={xVal}
              y2={yOffset + 4}
              stroke="#8bd7d2"
              strokeWidth="0.8"
            />
          ))
        )}
        {[-4, 48].map((xOffset, i) =>
          [8, 16, 24, 32, 40].map((yVal, j) => (
            <line
              key={`${i}-${j}`}
              x1={xOffset}
              y1={yVal}
              x2={xOffset + 4}
              y2={yVal}
              stroke="#8bd7d2"
              strokeWidth="0.8"
            />
          ))
        )}
        <circle cx="8" cy="8" r="1.5" fill="#8bd7d2" />
        <text x="24" y="28" fontSize="6.5" fill="#8bd7d2" textAnchor="middle" style={fontStyle}>
          ATmega
        </text>
        <text x="24" y="36" fontSize="6" fill="#9ca3af" textAnchor="middle" style={fontStyle}>
          328P
        </text>
      </g>

      {/* 16.000 MHz Crystal Oscillator */}
      <rect
        x="434"
        y="218"
        width="16"
        height="22"
        rx="2"
        stroke="#8bd7d2"
        strokeWidth="0.8"
        fill="#8bd7d2"
        fillOpacity="0.1"
      />
      <text x="442" y="232" fontSize="5.5" fill="#8bd7d2" textAnchor="middle" style={fontStyle}>
        16M
      </text>

      {/* PCB Trace Buses to Sensors and Motors */}
      <path
        d="M 376 220 L 330 220 L 330 140 L 350 140"
        stroke="#8bd7d2"
        strokeWidth="0.6"
        strokeDasharray="2 2"
        fill="none"
      />
      <path
        d="M 424 220 L 470 220 L 470 140 L 450 140"
        stroke="#8bd7d2"
        strokeWidth="0.6"
        strokeDasharray="2 2"
        fill="none"
      />

      {/* Neodymium N52 Downforce Magnet Bracket */}
      <g transform="translate(365, 305)">
        <rect
          x="0"
          y="0"
          width="70"
          height="28"
          rx="2"
          stroke="#e05638"
          strokeWidth="1.2"
          strokeDasharray="4 2"
          fill="#e05638"
          fillOpacity="0.12"
        />
        <text x="35" y="17" fontSize="7" fill="#e05638" fontWeight="bold" textAnchor="middle" style={fontStyle}>
          N52 MAGNET BRACKET
        </text>
      </g>

      {/* Dual Coreless Micro Motors & Gearbox Modules */}
      {/* Left Motor */}
      <g transform="translate(315, 285)">
        <rect
          x="0"
          y="0"
          width="26"
          height="62"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />
        <line x1="0" y1="20" x2="26" y2="20" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.6" />
        <text x="13" y="38" fontSize="6" fill="#8bd7d2" textAnchor="middle" style={fontStyle}>
          M-L
        </text>
        {/* Brass Spur Pinion */}
        <circle cx="13" cy="70" r="6" stroke="#8bd7d2" strokeWidth="0.8" fill="#8bd7d2" fillOpacity="0.15" />
      </g>

      {/* Right Motor */}
      <g transform="translate(459, 285)">
        <rect
          x="0"
          y="0"
          width="26"
          height="62"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />
        <line x1="0" y1="20" x2="26" y2="20" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.6" />
        <text x="13" y="38" fontSize="6" fill="#8bd7d2" textAnchor="middle" style={fontStyle}>
          M-R
        </text>
        {/* Brass Spur Pinion */}
        <circle cx="13" cy="70" r="6" stroke="#8bd7d2" strokeWidth="0.8" fill="#8bd7d2" fillOpacity="0.15" />
      </g>

      {/* Rear High-Traction Wheels with Silicone O-Rings */}
      {/* Left Wheel */}
      <rect
        x="264"
        y="320"
        width="34"
        height="55"
        rx="4"
        stroke="#8bd7d2"
        strokeWidth="1.5"
        fill="#131619"
      />
      <line x1="281" y1="320" x2="281" y2="375" stroke="#8bd7d2" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Right Wheel */}
      <rect
        x="502"
        y="320"
        width="34"
        height="55"
        rx="4"
        stroke="#8bd7d2"
        strokeWidth="1.5"
        fill="#131619"
      />
      <line x1="519" y1="320" x2="519" y2="375" stroke="#8bd7d2" strokeWidth="0.8" strokeDasharray="3 2" />

      {/* Center of Gravity Datum Mark */}
      <g transform="translate(400, 275)">
        <circle cx="0" cy="0" r="8" stroke="#e05638" strokeWidth="1.2" fill="#e05638" fillOpacity="0.1" />
        <circle cx="0" cy="0" r="3" stroke="#e05638" strokeWidth="1" fill="#e05638" fillOpacity="0.4" />
        <line x1="-12" y1="0" x2="12" y2="0" stroke="#e05638" strokeWidth="1.2" />
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#e05638" strokeWidth="1.2" />
      </g>

      {/* Dimension Lines */}
      {/* Track Width: 120mm */}
      <g style={fontStyle}>
        <line x1="264" y1="320" x2="264" y2="65" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="536" y1="320" x2="536" y2="65" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="270"
          y1="72"
          x2="530"
          y2="72"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="330" y="62" width="140" height="20" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="400" y="76" fontSize="9" fill="#8bd7d2" fontWeight="bold" textAnchor="middle">
          120.0 MM TRACK WIDTH
        </text>
      </g>

      {/* Overall Length: 190mm */}
      <g style={fontStyle}>
        <line x1="530" y1="90" x2="685" y2="90" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="530" y1="375" x2="685" y2="375" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="680"
          y1="96"
          x2="680"
          y2="369"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="635" y="225" width="90" height="18" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="680" y="237" fontSize="8" fill="#8bd7d2" textAnchor="middle">
          190.0 MM OAL
        </text>
      </g>

      {/* Technical Leader Callouts */}
      <g style={fontStyle} fontSize="8">
        {/* Optical Sensor Array Callout */}
        <polyline points="280,117 210,117 140,117" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="280" cy="117" r="2" fill="#8bd7d2" />
        <text x="135" y="113" fill="#8bd7d2" textAnchor="end" fontWeight="bold">
          QTR-8RC 8-CHANNEL IR ARRAY
        </text>
        <text x="135" y="124" fill="#9ca3af" textAnchor="end">
          9.52 MM PITCH // SUB-MS ADC
        </text>

        {/* Microcontroller Callout */}
        <polyline points="424,215 490,175 580,175" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="424" cy="215" r="2" fill="#8bd7d2" />
        <text x="586" y="171" fill="#8bd7d2" fontWeight="bold">
          ATMEGA328P 16MHz MCU
        </text>
        <text x="586" y="182" fill="#9ca3af">
          TIMER1 400Hz CTC INTERRUPT
        </text>

        {/* Downforce Magnet Callout */}
        <polyline points="365,319 320,319 230,319" stroke="#e05638" strokeWidth="0.8" fill="none" />
        <circle cx="365" cy="319" r="2" fill="#e05638" />
        <text x="225" y="315" fill="#e05638" textAnchor="end" fontWeight="bold">
          N52 DOWNFORCE BRACKET
        </text>
        <text x="225" y="326" fill="#e05638" textAnchor="end">
          1.2 KG ACTIVE MAGNETIC FLUX
        </text>

        {/* Coreless Motors Callout */}
        <polyline points="485,340 535,340 600,340" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="485" cy="340" r="2" fill="#8bd7d2" />
        <text x="606" y="337" fill="#8bd7d2" fontWeight="bold">
          DUAL CORELESS MOTORS
        </text>
        <text x="606" y="348" fill="#9ca3af">
          20:1 HIGH-SPEED GEARBOX
        </text>
      </g>
    </g>
  );
}

// --------------------------------------------------------------------------
// Vessel 04: VANGUARD-6 6-Wheel Rocker-Bogie SLAM Rover Schematic
// --------------------------------------------------------------------------
function VanguardSchematic() {
  const { arrowStartId, arrowEndId } = useSchematicIds();
  const fontStyle = { fontFamily: "var(--font-space-mono), monospace" };

  return (
    <g id="schematic-vanguard-6">
      {/* Ground Reference Plane */}
      <line x1="80" y1="400" x2="720" y2="400" stroke="#22262a" strokeWidth="1.2" />
      {/* Ground Hatch Ticks */}
      {[
        100, 140, 180, 220, 260, 300, 340, 380, 420, 460, 500, 540, 580, 620, 660, 700,
      ].map((xVal, idx) => (
        <line
          key={idx}
          x1={xVal}
          y1="400"
          x2={xVal - 8}
          y2="410"
          stroke="#22262a"
          strokeWidth="0.8"
        />
      ))}
      <text x="90" y="394" fontSize="7" fill="#9ca3af" style={fontStyle}>
        TERRAIN DATUM Z=0
      </text>

      {/* 6 Independent Wheel Assemblies (Side Elevation: 3 Visible Hubs) */}
      {/* Wheel 1: Front (Left) */}
      <g transform="translate(170, 355)">
        <circle cx="0" cy="0" r="45" stroke="#8bd7d2" strokeWidth="1.5" fill="#131619" />
        <circle cx="0" cy="0" r="28" stroke="#8bd7d2" strokeWidth="0.8" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="14" stroke="#8bd7d2" strokeWidth="1.2" fill="#8bd7d2" fillOpacity="0.15" />
        <circle cx="0" cy="0" r="4" fill="#8bd7d2" />
        {/* Chevron Treads */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, i) => (
          <line
            key={i}
            x1={38 * Math.cos((ang * Math.PI) / 180)}
            y1={38 * Math.sin((ang * Math.PI) / 180)}
            x2={45 * Math.cos((ang * Math.PI) / 180)}
            y2={45 * Math.sin((ang * Math.PI) / 180)}
            stroke="#8bd7d2"
            strokeWidth="1.2"
          />
        ))}
      </g>

      {/* Wheel 2: Middle */}
      <g transform="translate(390, 355)">
        <circle cx="0" cy="0" r="45" stroke="#8bd7d2" strokeWidth="1.5" fill="#131619" />
        <circle cx="0" cy="0" r="28" stroke="#8bd7d2" strokeWidth="0.8" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="14" stroke="#8bd7d2" strokeWidth="1.2" fill="#8bd7d2" fillOpacity="0.15" />
        <circle cx="0" cy="0" r="4" fill="#8bd7d2" />
        {/* Chevron Treads */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, i) => (
          <line
            key={i}
            x1={38 * Math.cos((ang * Math.PI) / 180)}
            y1={38 * Math.sin((ang * Math.PI) / 180)}
            x2={45 * Math.cos((ang * Math.PI) / 180)}
            y2={45 * Math.sin((ang * Math.PI) / 180)}
            stroke="#8bd7d2"
            strokeWidth="1.2"
          />
        ))}
      </g>

      {/* Wheel 3: Rear (Right) */}
      <g transform="translate(610, 355)">
        <circle cx="0" cy="0" r="45" stroke="#8bd7d2" strokeWidth="1.5" fill="#131619" />
        <circle cx="0" cy="0" r="28" stroke="#8bd7d2" strokeWidth="0.8" strokeDasharray="3 2" />
        <circle cx="0" cy="0" r="14" stroke="#8bd7d2" strokeWidth="1.2" fill="#8bd7d2" fillOpacity="0.15" />
        <circle cx="0" cy="0" r="4" fill="#8bd7d2" />
        {/* Chevron Treads */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, i) => (
          <line
            key={i}
            x1={38 * Math.cos((ang * Math.PI) / 180)}
            y1={38 * Math.sin((ang * Math.PI) / 180)}
            x2={45 * Math.cos((ang * Math.PI) / 180)}
            y2={45 * Math.sin((ang * Math.PI) / 180)}
            stroke="#8bd7d2"
            strokeWidth="1.2"
          />
        ))}
      </g>

      {/* Rocker-Bogie Linkage Arms */}
      {/* Main Rocker Linkage: Connects Front Wheel (170, 355) -> Main Chassis Pivot (350, 235) -> Bogie Pivot (480, 275) */}
      <path
        d="M 170 355 L 230 250 L 350 235 L 480 275"
        stroke="#8bd7d2"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Bogie Linkage: Connects Bogie Pivot (480, 275) -> Middle Wheel (390, 355) & Rear Wheel (610, 355) */}
      <path
        d="M 390 355 L 480 275 L 610 355"
        stroke="#8bd7d2"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Bogie Passive Articulation Pivot Joint */}
      <circle cx="480" cy="275" r="9" stroke="#e05638" strokeWidth="1.4" fill="#131619" />
      <circle cx="480" cy="275" r="4" fill="#e05638" />
      {/* Articulation Angular Arc */}
      <path
        d="M 465 260 A 24 24 0 0 1 498 260"
        stroke="#e05638"
        strokeWidth="1"
        fill="none"
        strokeDasharray="2 2"
      />
      <text x="480" y="250" fontSize="7" fill="#e05638" fontWeight="bold" textAnchor="middle" style={fontStyle}>
        ±28° ARTICULATION
      </text>

      {/* Main Rocker Pivot Bearing on Central Chassis */}
      <circle cx="350" cy="235" r="10" stroke="#8bd7d2" strokeWidth="1.5" fill="#0d1114" />
      <circle cx="350" cy="235" r="5" fill="#8bd7d2" />

      {/* Central Chassis / Compute Deck Container */}
      <g transform="translate(260, 160)">
        <rect
          x="0"
          y="0"
          width="230"
          height="85"
          rx="6"
          stroke="#8bd7d2"
          strokeWidth="1.5"
          fill="#131619"
        />
        {/* NVIDIA Jetson Orin Compute Tray */}
        <rect
          x="25"
          y="25"
          width="180"
          height="45"
          rx="3"
          stroke="#8bd7d2"
          strokeWidth="1"
          strokeDasharray="3 2"
          fill="#8bd7d2"
          fillOpacity="0.08"
        />
        {/* Finned Heat Sink */}
        {[35, 45, 55, 65, 75, 85, 95, 105, 115].map((xVal, i) => (
          <line
            key={i}
            x1={xVal}
            y1="32"
            x2={xVal}
            y2="48"
            stroke="#8bd7d2"
            strokeWidth="0.8"
            opacity="0.6"
          />
        ))}
        <text x="135" y="44" fontSize="7" fill="#8bd7d2" fontWeight="bold" style={fontStyle}>
          NVIDIA JETSON
        </text>
        <text x="135" y="55" fontSize="6.5" fill="#9ca3af" style={fontStyle}>
          ORIN NANO 40 TOPS
        </text>
      </g>

      {/* Sensor Mast & 360° LiDAR Turret Dome */}
      <g transform="translate(355, 75)">
        {/* Mast Struts */}
        <line x1="12" y1="85" x2="12" y2="40" stroke="#8bd7d2" strokeWidth="1.2" />
        <line x1="38" y1="85" x2="38" y2="40" stroke="#8bd7d2" strokeWidth="1.2" />
        <line x1="12" y1="75" x2="38" y2="55" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />
        <line x1="38" y1="75" x2="12" y2="55" stroke="#8bd7d2" strokeWidth="0.8" opacity="0.5" />

        {/* LiDAR Base Turret */}
        <rect
          x="0"
          y="24"
          width="50"
          height="16"
          rx="2"
          stroke="#8bd7d2"
          strokeWidth="1.2"
          fill="#131619"
        />
        {/* Optical Scanning Dome */}
        <path
          d="M 5 24 C 5 8 45 8 45 24 Z"
          stroke="#8bd7d2"
          strokeWidth="1.4"
          fill="#8bd7d2"
          fillOpacity="0.2"
        />
        <circle cx="25" cy="18" r="3.5" fill="#8bd7d2" />

        {/* Laser Scan Fan Rays */}
        <line x1="25" y1="18" x2="-80" y2="-20" stroke="#8bd7d2" strokeWidth="0.7" strokeDasharray="3 3" opacity="0.6" />
        <line x1="25" y1="18" x2="140" y2="-15" stroke="#8bd7d2" strokeWidth="0.7" strokeDasharray="3 3" opacity="0.6" />
      </g>

      {/* Datum R-6 Indicator (Main Rocker Center) */}
      <g transform="translate(350, 235)">
        <circle cx="0" cy="0" r="14" stroke="#e05638" strokeWidth="0.8" strokeDasharray="2 2" fill="none" />
        <line x1="-18" y1="0" x2="18" y2="0" stroke="#e05638" strokeWidth="1" />
        <line x1="0" y1="-18" x2="0" y2="18" stroke="#e05638" strokeWidth="1" />
      </g>

      {/* Ground Clearance Dimension Line */}
      <g style={fontStyle}>
        <line x1="230" y1="245" x2="230" y2="400" stroke="#8bd7d2" strokeWidth="0.8" markerStart={`url(#${arrowStartId})`} markerEnd={`url(#${arrowEndId})`} />
        <line x1="210" y1="245" x2="250" y2="245" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="2 2" />
        <rect x="238" y="315" width="112" height="18" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="294" y="327" fontSize="7.5" fill="#8bd7d2" textAnchor="middle">
          CLEARANCE: 145.0 MM
        </text>
      </g>

      {/* Overall Length Dimension: 580mm */}
      <g style={fontStyle}>
        <line x1="125" y1="355" x2="125" y2="55" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="655" y1="355" x2="655" y2="55" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="131"
          y1="62"
          x2="649"
          y2="62"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="330" y="52" width="140" height="20" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="400" y="66" fontSize="9" fill="#8bd7d2" fontWeight="bold" textAnchor="middle">
          580.0 MM OVERALL LENGTH
        </text>
      </g>

      {/* Total Height Dimension: 390mm */}
      <g style={fontStyle}>
        <line x1="400" y1="80" x2="710" y2="80" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line x1="655" y1="400" x2="710" y2="400" stroke="#8bd7d2" strokeWidth="0.6" strokeDasharray="3 3" />
        <line
          x1="705"
          y1="86"
          x2="705"
          y2="394"
          stroke="#8bd7d2"
          strokeWidth="1"
          markerStart={`url(#${arrowStartId})`}
          markerEnd={`url(#${arrowEndId})`}
        />
        <rect x="660" y="225" width="90" height="18" fill="#0d1114" stroke="#22262a" strokeWidth="0.8" />
        <text x="705" y="237" fontSize="8" fill="#8bd7d2" textAnchor="middle">
          390.0 MM HEIGHT
        </text>
      </g>

      {/* Technical Leader Callouts */}
      <g style={fontStyle} fontSize="8">
        {/* LiDAR Turret Callout */}
        <polyline points="380,82 320,50 220,50" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="380" cy="82" r="2" fill="#8bd7d2" />
        <text x="215" y="47" fill="#8bd7d2" textAnchor="end" fontWeight="bold">
          360° LIDAR TURRET DOME
        </text>
        <text x="215" y="58" fill="#9ca3af" textAnchor="end">
          RPLIDAR A2 // 12M RANGE / 10Hz
        </text>

        {/* Compute Platform Callout */}
        <polyline points="490,200 540,200 620,200" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="490" cy="200" r="2" fill="#8bd7d2" />
        <text x="626" y="196" fill="#8bd7d2" fontWeight="bold">
          COMPUTE TRAY: JETSON ORIN
        </text>
        <text x="626" y="207" fill="#9ca3af">
          ROS2 HUMBLE // 3D RTAB-MAP SLAM
        </text>

        {/* Rocker-Bogie Linkage Callout */}
        <polyline points="480,285 480,315 440,315" stroke="#e05638" strokeWidth="0.8" fill="none" />
        <circle cx="480" cy="285" r="2" fill="#e05638" />
        <text x="435" y="312" fill="#e05638" textAnchor="end" fontWeight="bold">
          ROCKER-BOGIE PIVOT
        </text>
        <text x="435" y="323" fill="#e05638" textAnchor="end">
          PASSIVE STEP TRAVERSE
        </text>

        {/* Wheel Hub Callout */}
        <polyline points="170,355 125,355 75,355" stroke="#8bd7d2" strokeWidth="0.8" fill="none" />
        <circle cx="170" cy="355" r="2" fill="#8bd7d2" />
        <text x="70" y="351" fill="#8bd7d2" textAnchor="end" fontWeight="bold">
          6X BLDC HUB MOTORS
        </text>
        <text x="70" y="362" fill="#9ca3af" textAnchor="end">
          HIGH-TORQUE DIRECT DRIVE Ø130MM
        </text>
      </g>
    </g>
  );
}
