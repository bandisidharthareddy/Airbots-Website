"use client";

import React, { useState } from "react";
import TelemetryErrorSystem, { ErrorStateType, ERROR_STATES } from "@/components/feedback/TelemetryErrorSystem";

export default function ErrorTestHarnessPage() {
  const [selectedState, setSelectedState] = useState<ErrorStateType>("404");

  const stateKeys = Object.keys(ERROR_STATES) as ErrorStateType[];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-8 max-w-7xl mx-auto">
      {/* Control Switcher Bar */}
      <div className="airbots-glass-panel border border-[#2c3238] rounded-xl p-4 sm:p-6 mb-8 select-none">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#22262a]">
          <div>
            <span className="font-mono text-xs text-[#e05638] tracking-[0.2em] uppercase font-bold">
              FOUNDRY RESILIENCE TEST RIG
            </span>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight">
              12 Canonical Error &amp; Fault States
            </h1>
          </div>
          <span className="font-mono text-[11px] text-[#9ca3af] bg-[#121518] px-3 py-1.5 rounded border border-[#22262a]">
            ACTIVE STATE: <strong className="text-[#f0f2f5]">{selectedState}</strong>
          </span>
        </div>

        {/* State Selection Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2 pt-4">
          {stateKeys.map((key) => {
            const isSelected = selectedState === key;
            return (
              <button
                key={key}
                onClick={() => setSelectedState(key)}
                className={`px-3 py-2 rounded font-mono text-xs text-center border transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#e05638] text-white border-[#e05638] font-bold shadow-[0_0_12px_rgba(224,86,56,0.4)]"
                    : "bg-[#131619]/90 text-[#9ca3af] border-[#22262a] hover:text-[#f0f2f5] hover:border-[#3b424a]"
                }`}
              >
                {key}
              </button>
            );
          })}
        </div>
      </div>

      {/* Render Selected Telemetry Screen */}
      <TelemetryErrorSystem state={selectedState} />
    </div>
  );
}
