"use client";

import * as React from "react";
import { Tilt } from "@/components/unlumen-ui/tilt";
import { TiltCard } from "@/components/unlumen-ui/tilt-card";
import { ClippedCircle } from "@/components/unlumen-ui/clipped-circle";

export default function InteractionTestPage() {
  const [cardClicked, setCardClicked] = React.useState(false);
  const [childClicked, setChildClicked] = React.useState(false);
  const [actuatorClicks, setActuatorClicks] = React.useState(0);
  const [stampClicks, setStampClicks] = React.useState(0);
  const [toggleActive, setToggleActive] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#0b0d0e] p-8 text-[#f0f2f5] font-sans">
      <h1 className="text-2xl font-heading mb-6">Interaction & Motion Test Suite</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mb-12">
        {/* Test Card 1: TiltCard with link href */}
        <div id="wrapper-tilt-card-link">
          <TiltCard
            id="test-tilt-card-link"
            title="AERO-CHASSIS MK-IV"
            description="High-strength carbon-titanium composite airframe with integrated telemetry."
            price="420 KN"
            badgeLabel="DEPLOYED"
            badgeVariant="success"
            href="#verified-link-success"
            onClick={() => setCardClicked(true)}
          />
        </div>

        {/* Test Card 2: TiltCard with child interactive elements */}
        <div id="wrapper-tilt-card-children">
          <TiltCard
            id="test-tilt-card-children"
            title="TELEMETRY CORE"
            description="Sub-millisecond sensor acquisition with fail-safe bus."
            price="98.4%"
            badgeLabel="ACTIVE"
            badgeVariant="warning"
          >
            <button
              id="test-child-button"
              type="button"
              className="mt-3 px-3 py-1 bg-[#2c3238] hover:bg-[#3e454e] text-xs font-mono rounded text-[#f0f2f5] transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setChildClicked(true);
              }}
            >
              TRIGGER CHILD ACTION
            </button>
          </TiltCard>
        </div>
      </div>

      {/* Test 3: Standalone Tilt + ClippedCircle for isolated pointer physics tracking */}
      <div className="max-w-md mb-12" id="wrapper-standalone-tilt">
        <Tilt
          id="test-standalone-tilt"
          className="relative h-48 w-full bg-[#181c20] border border-[#2c3238] rounded-2xl p-6 flex flex-col justify-between overflow-hidden"
        >
          <div>
            <span className="text-xs font-mono text-[#9ca3af]">STANDALONE TILT + SHINE</span>
            <h3 className="text-lg font-heading text-[#f0f2f5] mt-1">Tactile Physics Rig</h3>
          </div>
          <ClippedCircle circleClassName="bg-white/20" circleSize={400} />
        </Tilt>
      </div>

      {/* Test 4: Tactile Buttons Suite */}
      <div className="flex flex-wrap gap-4 items-center mb-8" id="wrapper-tactile-buttons">
        <button
          id="test-btn-actuator"
          type="button"
          className="btn-actuator"
          onClick={() => setActuatorClicks(c => c + 1)}
        >
          Actuator Switch
        </button>

        <button
          id="test-btn-stamp"
          type="button"
          className="btn-stamp"
          onClick={() => setStampClicks(c => c + 1)}
        >
          Archival Stamp
        </button>

        <button
          id="test-btn-toggle"
          type="button"
          className={`btn-toggle ${toggleActive ? "state-safety" : ""}`}
          onClick={() => setToggleActive(a => !a)}
        >
          Bus State: {toggleActive ? "ENGAGED" : "NOMINAL"}
        </button>

        <a
          id="test-btn-folio"
          href="#folio-link"
          className="btn-folio"
        >
          Folio Index 01 &rarr;
        </a>
      </div>

      {/* State Diagnostics Box */}
      <div id="diagnostics-box" className="p-4 bg-[#121518] border border-[#2c3238] rounded-lg text-xs font-mono space-y-1">
        <div id="diag-card-clicked">{cardClicked ? "YES" : "NO"}</div>
        <div id="diag-child-clicked">{childClicked ? "YES" : "NO"}</div>
        <div id="diag-actuator-clicks">{actuatorClicks}</div>
        <div id="diag-stamp-clicks">{stampClicks}</div>
        <div id="diag-toggle-active">{toggleActive ? "YES" : "NO"}</div>
      </div>
    </div>
  );
}
