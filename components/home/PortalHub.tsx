"use client";

import React from "react";
import { Link } from "next-view-transitions";

export default function PortalHub() {
  return (
    <section id="portals" className="w-full relative z-30 select-none">
      
      {/* =====================================================================
          SECTION 1: FLEET ARCHITECTURE (DARK ARCHITECTURAL SPREAD #0b0d0e)
          ===================================================================== */}
      <div className="w-full bg-[#0b0d0e] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-b border-[#22262a] cv-auto-section">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-16 sm:gap-24">
          
          {/* Section Header & Eyebrow */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#22262a]">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#e05638] animate-pulse" />
                <span className="font-mono text-xs tracking-[0.2em] text-[#9ca3af] uppercase font-semibold">
                  01 · FLEET ARCHITECTURE & HEAVY COMBAT
                </span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl md:text-6xl text-[#f0f2f5] tracking-tight">
                Fleet Architecture
              </h2>
            </div>
            <p className="font-sans text-sm text-[#9ca3af] max-w-md leading-relaxed">
              Industrial combat robotics and autonomous survey avionics engineered from first principles in Room B-321 at VNRVJIET.
            </p>
          </div>

          {/* =================================================================
              TITAN-60: DOMINANT UNBOXED FULL-WIDTH INDUSTRIAL SPREAD
              ================================================================= */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#22262a] gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#e05638] font-bold tracking-widest uppercase">
                  HEAVYWEIGHT PLATFORM · CHASSIS REV 4.2
                </span>
                <span className="text-[#22262a] hidden sm:inline">//</span>
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-wider hidden sm:inline">
                  SERIAL ID: TTN-60-HYD
                </span>
              </div>
              <span className="font-mono text-xs text-[#f0f2f5] px-2.5 py-0.5 rounded bg-[#181c20] border border-[#2c3238] self-start sm:self-auto font-semibold">
                NATIONAL 1ST PLACE · IIT BOMBAY TECHFEST
              </span>
            </div>

            {/* Asymmetric Dominant Industrial Grid: Image with Vector Leaders + Unboxed Certificate */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              
              {/* Left 7 Columns: Dominant Imagery with Vector Leader Callouts */}
              <div className="lg:col-span-7 relative min-h-[420px] sm:min-h-[500px] bg-[#121518] border border-[#22262a] rounded-xl overflow-hidden flex items-center justify-center group">
                <img
                  src="/assets/combat_robot.jpg"
                  alt="Titan-60 Combat Battlebot"
                  className="w-full h-full object-cover filter contrast-[1.08] brightness-[0.92] transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Tactical Vignette Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0e] via-[#0b0d0e]/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d0e]/50 via-transparent to-transparent pointer-events-none" />

                {/* Vector Leader Callout 1: Hardox 500 Monocoque Armor */}
                <div className="absolute top-1/4 left-6 sm:left-10 z-10 flex flex-col pointer-events-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#e05638] shadow-[0_0_8px_#e05638]" />
                    <span className="font-mono text-[11px] font-bold text-[#f0f2f5] tracking-wider uppercase border border-[#2c3238] airbots-glass-subtle px-2 py-0.5">
                      HARDOX 500 ARMOR PLATE
                    </span>
                  </div>
                  <div className="h-10 w-px bg-gradient-to-b from-[#e05638] to-transparent ml-1 my-1" />
                  <span className="font-mono text-[9px] text-[#9ca3af] tracking-widest uppercase pl-3">
                    8MM CNC-MILLED GLACIS // 1200 MPA YIELD
                  </span>
                </div>

                {/* Vector Leader Callout 2: 6500 RPM Tungsten Drum Weapon */}
                <div className="absolute bottom-16 right-6 sm:right-10 z-10 flex flex-col items-end pointer-events-none text-right">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#ff6432] tracking-wider uppercase border border-[#2c3238] airbots-glass-subtle px-2 py-0.5">
                      6,500 RPM TUNGSTEN DRUM
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#ff6432] shadow-[0_0_8px_#ff6432]" />
                  </div>
                  <div className="h-10 w-px bg-gradient-to-b from-[#ff6432] to-transparent mr-1 my-1 self-end" />
                  <span className="font-mono text-[9px] text-[#9ca3af] tracking-widest uppercase pr-3">
                    ASYMMETRIC COUNTERWEIGHT // 14.8 KJ DISCHARGE
                  </span>
                </div>

                {/* Bottom Spec Footer Pill */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-mono text-[#9ca3af] border-t border-[#22262a]/80 pt-2 backdrop-blur-sm">
                  <span>COMBAT MASS: 60.00 KG</span>
                  <span>DUAL 24V 120A VESC INVERTERS</span>
                </div>
              </div>

              {/* Right 5 Columns: Unboxed Certified Test Certificate */}
              <div className="lg:col-span-5 bg-[#121518] border border-[#22262a] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-[#22262a] mb-6">
                    <span className="font-mono text-[11px] text-[#9ca3af] tracking-[0.2em] uppercase font-semibold">
                      BALLISTIC CALIBRATION CERTIFICATE
                    </span>
                    <span className="font-mono text-[11px] text-[#10b981] font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                      CERTIFIED DYNAMICS
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight mb-2">
                    Titan-60 Drum Spinner
                  </h3>
                  <p className="font-sans text-sm text-[#9ca3af] leading-relaxed mb-8">
                    Engineered for catastrophic kinetic energy transfer in double-elimination heavyweight national tournaments. Driven by high-current brushless motor blocks with active thermal shunt sink.
                  </p>

                  {/* Highlighted Kinetic Energy in Massive 56px Tabular Type */}
                  <div className="p-5 rounded-lg bg-[#181c20] border border-[#2c3238] mb-8">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9ca3af] block mb-1">
                      KINETIC ENERGY DISCHARGE AT TIP VELOCITY
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono font-black text-5xl sm:text-6xl text-[#f0f2f5] tracking-tight">
                        14.8
                      </span>
                      <span className="font-mono font-bold text-2xl sm:text-3xl text-[#e05638]">
                        kJ
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#9ca3af] block mt-2 border-t border-[#22262a] pt-2">
                      CALCULATED MOMENT OF INERTIA: 0.0712 kg·m² @ 680 rad/s
                    </span>
                  </div>

                  {/* Unboxed Tabular Specification Index */}
                  <div className="border-t border-[#22262a] divide-y divide-[#22262a]">
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Weapon Periphery Speed</span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">6,500 RPM</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Chassis Material</span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Hardox 500 Monocoque</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">Drive Inverter System</span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">Dual 24V 120A VESC</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between">
                      <span className="font-sans text-xs sm:text-sm text-[#9ca3af]">RF Telemetry Link</span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-[#f0f2f5]">915 MHz ExpressLRS 500Hz</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#22262a]">
                  <Link
                    href="/arsenal"
                    className="btn-actuator w-full justify-center"
                  >
                    <span>EXPLORE COMBAT ARSENAL</span>
                    <span className="text-[#e05638]">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================================
              AERO-116: WIDE PANORAMIC ARCHITECTURAL FLIGHT DOSSIER
              (Distinct asymmetric composition — NOT interchangeable with Titan-60!)
              ================================================================= */}
          <div className="bg-[#121518] border border-[#22262a] rounded-xl p-6 sm:p-10 flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#22262a] gap-3">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                <span className="font-mono text-xs text-[#2563eb] font-bold tracking-widest uppercase">
                  AUTONOMOUS AVIONICS DOSSIER // FLIGHT ENVELOPE
                </span>
                <span className="text-[#22262a] hidden sm:inline">//</span>
                <span className="font-mono text-xs text-[#9ca3af] uppercase hidden sm:inline">
                  PLATFORM: AERO-116 WING
                </span>
              </div>
              <span className="font-mono text-xs text-[#f0f2f5] px-3 py-1 rounded bg-[#181c20] border border-[#2c3238] font-semibold self-start sm:self-auto">
                GOLD MEDAL · BITS PILANI APOGEE
              </span>
            </div>

            {/* Panoramic 12-Column Flight Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Drone Imagery + Flight Plan Coordinate Overlay (5 cols) */}
              <div className="lg:col-span-5 relative h-64 sm:h-80 rounded-lg border border-[#22262a] overflow-hidden bg-[#0b0d0e] group">
                <img
                  src="/assets/aerospace_drone.jpg"
                  alt="Aero-116 Fixed-Wing Drone"
                  className="w-full h-full object-cover filter contrast-[1.05] brightness-[0.92] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d0e]/90 via-transparent to-transparent pointer-events-none" />

                {/* RTK Positioning Tag */}
                <div className="absolute top-3 left-3 px-2.5 py-1 border border-[#2c3238] rounded font-mono text-[10px] text-[#f0f2f5] font-semibold flex items-center gap-1.5 airbots-glass-subtle">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                  <span>CENTIMETER RTK GPS ACTIVE</span>
                </div>

                {/* Flight Envelope Coordinates Overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-[#9ca3af] bg-[#0b0d0e]/80 px-3 py-1.5 rounded border border-[#22262a]">
                  <span>WINGSPAN: 1,160 MM</span>
                  <span className="text-[#2563eb]">AIRFOIL: MH-60 EPP</span>
                </div>
              </div>

              {/* Panoramic Flight Envelope Matrix & Specifications (7 cols) */}
              <div className="lg:col-span-7 flex flex-col justify-between h-full gap-6">
                <div>
                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#f0f2f5] tracking-tight mb-2">
                    Aero-116 Fixed-Wing Autonomous Survey
                  </h3>
                  <p className="font-sans text-sm text-[#9ca3af] leading-relaxed mb-6">
                    Long-range aerial reconnaissance platform featuring ArduPilot RTK mission navigation, carbon fiber spar reinforcement, and fail-safe return-to-launch (RTL) telemetry routines.
                  </p>

                  {/* Flight Envelope 4-Matrix Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-lg bg-[#181c20] border border-[#2c3238] mb-6">
                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#9ca3af] uppercase block">
                        TELEMETRY RANGE
                      </span>
                      <span className="font-mono font-bold text-xl sm:text-2xl text-[#f0f2f5]">
                        25 km
                      </span>
                      <span className="font-sans text-[11px] text-[#9ca3af] block mt-0.5">Bidirectional RF</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#9ca3af] uppercase block">
                        FLIGHT CEILING
                      </span>
                      <span className="font-mono font-bold text-xl sm:text-2xl text-[#f0f2f5]">
                        350 m
                      </span>
                      <span className="font-sans text-[11px] text-[#9ca3af] block mt-0.5">AGL Envelope</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#9ca3af] uppercase block">
                        SPRINT VELOCITY
                      </span>
                      <span className="font-mono font-bold text-xl sm:text-2xl text-[#f0f2f5]">
                        88 km/h
                      </span>
                      <span className="font-sans text-[11px] text-[#9ca3af] block mt-0.5">Cruise: 62 km/h</span>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] tracking-wider text-[#9ca3af] uppercase block">
                        AUTONOMOUS CONTROLLER
                      </span>
                      <span className="font-mono font-bold text-sm sm:text-base text-[#2563eb] block mt-1">
                        Pixhawk 6C
                      </span>
                      <span className="font-sans text-[11px] text-[#9ca3af] block mt-0.5">ArduPlane RTK</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#22262a]">
                  <span className="font-mono text-xs text-[#9ca3af]">
                    MISSION ARCHITECTURE: 48 MIN CONTINUOUS AUTONOMOUS SURVEY
                  </span>
                  <Link
                    href="/arsenal"
                    className="btn-actuator w-full sm:w-auto"
                  >
                    <span>VIEW AVIONICS DOSSIER</span>
                    <span className="text-[#2563eb]">→</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* =====================================================================
          SECTION 2: TELEMETRY CORE (DELIBERATE RHYTHMIC SHIFT TO WARM IVORY PAPER #f4f3ef)
          ===================================================================== */}
      <div id="telemetry-section" className="w-full bg-[#f4f3ef] text-[#111315] py-20 px-4 sm:px-8 md:px-12 border-y border-[#dfdad0] cv-auto-section">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-14">
          
          {/* IEEE Journal Paper Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#dfdad0]">
            <div>
              <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-[#5a5852] uppercase tracking-[0.2em] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#e05638]" />
                <span>IEEE TRANSACTIONS ON REAL-TIME CONTROL SYSTEMS // PAPER 8821</span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#111315] tracking-tight">
                400Hz Discrete State Estimation &amp; PID Kernel
              </h2>
            </div>
            <div className="max-w-md">
              <p className="font-sans text-sm text-[#5a5852] leading-relaxed">
                Hardware interrupt-driven feedback execution on bare-metal ATmega328P / STM32F4. Deterministic 2.5ms loop jitter controlled within 12 microseconds without RTOS preemption overhead.
              </p>
            </div>
          </div>

          {/* IEEE Engineering Paper 2-Column Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Left Column: Bare-Metal ATmega328P Timer1 CTC Kernel on #ebe8e1 Card */}
            <div className="lg:col-span-7 bg-[#ebe8e1] border border-[#dfdad0] p-6 sm:p-8 flex flex-col justify-between rounded-none shadow-sm">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#dfdad0] mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#111315] uppercase tracking-wider">
                      KERNEL: ATmega328P_Timer1_CTC.c
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#5a5852]">
                    CLOCK: 16.000 MHz · PRESCALER 64
                  </span>
                </div>

                {/* Annotated Code Block */}
                <div className="bg-[#111315] text-[#f4f3ef] p-4 sm:p-5 rounded font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto shadow-inner">
                  <pre className="text-[#a5b4fc]">
{`// ATmega328P Timer1 CTC Vector @ 400Hz (2.5ms deterministic tick)
ISR(TIMER1_COMPA_vect) {
    int16_t current_adc = ADC_read_dma();
    int16_t error = target_setpoint - current_adc;

    // Q8.8 Fixed-Point PID Execution (Zero Floating Point Penalty)
    int32_t p_term = ((int32_t)kp_q8 * error) >> 8;
    integral_accum += error;

    // Dynamic Anti-Windup Clamping [-512, +512]
    if (integral_accum > 512) integral_accum = 512;
    else if (integral_accum < -512) integral_accum = -512;

    int32_t i_term = ((int32_t)ki_q8 * integral_accum) >> 8;
    int32_t d_term = ((int32_t)kd_q8 * (error - prev_error)) >> 8;
    prev_error = error;

    int16_t u_out = (int16_t)(p_term + i_term + d_term);
    OCR1A = clamp_pwm(u_out);
}`}
                  </pre>
                </div>

                {/* Marginal Technical Annotations */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#dfdad0] text-[11px] font-mono text-[#5a5852]">
                  <div>
                    <span className="font-bold text-[#111315] block">ISR Latency:</span>
                    <span>1.82 µs Zero-Copy DMA</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#111315] block">Loop Determinism:</span>
                    <span>&lt; 0.04% Jitter Window</span>
                  </div>
                  <div>
                    <span className="font-bold text-[#111315] block">Fixed-Point:</span>
                    <span>Q8.8 Scaled Integer</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#dfdad0] flex items-center justify-between text-xs font-mono text-[#5a5852]">
                <span>SOURCE: /firmware/core/pid_timer1.c</span>
                <span>REV 3.14-PROD</span>
              </div>
            </div>

            {/* Right Column: Oscilloscope Error Curve e(t) + Physical Vernier Potentiometers */}
            <div className="lg:col-span-5 bg-[#ebe8e1] border border-[#dfdad0] p-6 sm:p-8 flex flex-col justify-between rounded-none shadow-sm">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#dfdad0] mb-4">
                  <span className="font-mono text-xs font-bold text-[#111315] uppercase tracking-wider">
                    OSCILLOSCOPE TRACE: e(t) DECAY
                  </span>
                  <span className="font-mono text-[11px] text-[#e05638] font-bold">
                    400 Hz REAL-TIME
                  </span>
                </div>

                {/* Oscilloscope Visual Display Screen */}
                <div className="w-full h-44 bg-[#0d1214] border border-[#2a3a40] rounded p-2 relative overflow-hidden flex flex-col justify-between">
                  {/* Graticule Grid Lines */}
                  <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#10b981_1px,transparent_1px),linear-gradient(to_bottom,#10b981_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

                  {/* SVG Curves: Error Decay e(t) + P, I, D Responses */}
                  <svg className="w-full h-full" viewBox="0 0 320 140" fill="none" preserveAspectRatio="none">
                    {/* Zero-error Baseline */}
                    <line x1="0" y1="70" x2="320" y2="70" stroke="#334155" strokeDasharray="3 3" strokeWidth="1" />
                    
                    {/* Step Setpoint */}
                    <path d="M 0 110 L 40 110 L 40 30 L 320 30" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 4" />
                    
                    {/* Proportional Spike Curve (Orange) */}
                    <path d="M 40 30 Q 70 120 120 75 T 200 70 L 320 70" stroke="#ff8d51" strokeWidth="1.5" strokeOpacity="0.7" />
                    
                    {/* Derivative Damping Curve (Blue) */}
                    <path d="M 40 30 Q 80 15 130 65 T 220 70 L 320 70" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.7" />

                    {/* Overall Closed-Loop Response (Green) */}
                    <path d="M 40 110 Q 75 10 110 38 T 170 30 L 320 30" stroke="#10b981" strokeWidth="2.5" />
                  </svg>

                  {/* Legend Overlay */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono px-2 text-[#94a3b8] bg-[#0d1214]/80 py-0.5 rounded">
                    <span className="text-[#10b981] font-bold">CH1: Closed-Loop Response</span>
                    <span className="text-[#ff8d51]">CH2: Error e(t)</span>
                    <span className="text-[#38bdf8]">CH3: Damping</span>
                  </div>
                </div>

                {/* Physical Potentiometer-Styled Vernier Dials */}
                <div className="mt-6">
                  <span className="font-mono text-[11px] text-[#5a5852] uppercase tracking-[0.16em] block mb-3 font-semibold">
                    PHYSICAL GAIN VERNIER CALIBRATION
                  </span>
                  
                  <div className="grid grid-cols-3 gap-3">
                    {/* Kp Vernier Dial */}
                    <div className="p-3 bg-[#f4f3ef] border border-[#dfdad0] flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full border-2 border-[#111315] relative flex items-center justify-center my-1 shadow-sm bg-[#ebe8e1]">
                        <div className="absolute inset-0 rounded-full border border-dashed border-[#5a5852]/40" />
                        <div className="w-1 h-4 bg-[#e05638] absolute top-1 rounded-full" />
                        <span className="font-mono text-[9px] font-bold text-[#111315]">1.82</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#5a5852] uppercase font-bold mt-1">Kp PROPORTIONAL</span>
                      <span className="font-mono text-[9px] text-[#111315]">1.820</span>
                    </div>

                    {/* Ki Vernier Dial */}
                    <div className="p-3 bg-[#f4f3ef] border border-[#dfdad0] flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full border-2 border-[#111315] relative flex items-center justify-center my-1 shadow-sm bg-[#ebe8e1]">
                        <div className="absolute inset-0 rounded-full border border-dashed border-[#5a5852]/40" />
                        <div className="w-1 h-4 bg-[#111315] absolute top-1 rounded-full rotate-45 origin-bottom" />
                        <span className="font-mono text-[9px] font-bold text-[#111315]">0.04</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#5a5852] uppercase font-bold mt-1">Ki INTEGRAL</span>
                      <span className="font-mono text-[9px] text-[#111315]">0.040</span>
                    </div>

                    {/* Kd Vernier Dial */}
                    <div className="p-3 bg-[#f4f3ef] border border-[#dfdad0] flex flex-col items-center text-center">
                      <div className="w-12 h-12 rounded-full border-2 border-[#111315] relative flex items-center justify-center my-1 shadow-sm bg-[#ebe8e1]">
                        <div className="absolute inset-0 rounded-full border border-dashed border-[#5a5852]/40" />
                        <div className="w-1 h-4 bg-[#111315] absolute top-1 rounded-full -rotate-45 origin-bottom" />
                        <span className="font-mono text-[9px] font-bold text-[#111315]">0.42</span>
                      </div>
                      <span className="font-mono text-[10px] text-[#5a5852] uppercase font-bold mt-1">Kd DERIVATIVE</span>
                      <span className="font-mono text-[9px] text-[#111315]">0.420</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button: Authentic Embossed Ink Stamp on Warm Paper */}
              <div className="mt-8 pt-4 border-t border-[#dfdad0]">
                <Link
                  href="/telemetry"
                  className="btn-stamp w-full justify-center"
                >
                  LAUNCH CONTROL LOOP TELEMETRY →
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* =====================================================================
          SECTION 3: CHAMPIONSHIP CHRONICLE (RETURN TO DEEP CHARCOAL #0b0d0e)
          ===================================================================== */}
      <div id="arena-section" className="w-full bg-[#0b0d0e] py-20 sm:py-28 px-4 sm:px-8 md:px-12 border-b border-[#22262a] cv-auto-section">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-12">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 border-b border-[#22262a] gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                <span className="font-mono text-xs text-[#9ca3af] uppercase tracking-[0.2em] font-semibold">
                  03 · RACING LEDGER &amp; OLYMPIC PODIUMS
                </span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#f0f2f5] tracking-tight">
                Championship Chronicle
              </h2>
            </div>
            <span className="px-3.5 py-1.5 rounded bg-[#181c20] border border-[#2c3238] font-mono text-xs text-[#f59e0b] font-bold self-start sm:self-auto flex items-center gap-2">
              <span>★</span>
              <span>27 NATIONAL PODIUMS · EST. 2025</span>
            </span>
          </div>

          <p className="font-sans text-sm text-[#9ca3af] max-w-2xl leading-relaxed">
            Authentic collegiate robotics racing records and national titles secured by the AIRBOTS varsity team across India&apos;s premier competitive engineering arenas.
          </p>

          {/* High-Stakes Olympic / Formula 1 Seasonal Race Ledger */}
          <div className="w-full border-t border-[#22262a] divide-y divide-[#22262a]">
            
            {/* Record 1: IIT Bombay Techfest RoboWars */}
            <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#121518] px-3 sm:px-4 rounded transition-colors group">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                <span className="font-bold text-[#f0f2f5]">SEASON 2024</span>
              </div>
              
              <div className="md:col-span-5">
                <div className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] group-hover:text-white transition-colors">
                  IIT Bombay Techfest RoboWars
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  National Heavyweight Combat Division · Undefeated Double Elimination Bracket
                </div>
              </div>

              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-bold text-[#f59e0b] flex items-center gap-2">
                <span className="text-base">🥇</span>
                <span>1ST PLACE NATIONAL CHAMPION</span>
              </div>

              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                Titan-60 // 14.8 kJ
              </div>
            </div>

            {/* Record 2: BITS Pilani APOGEE */}
            <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#121518] px-3 sm:px-4 rounded transition-colors group">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b]" />
                <span className="font-bold text-[#f0f2f5]">SEASON 2025</span>
              </div>
              
              <div className="md:col-span-5">
                <div className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] group-hover:text-white transition-colors">
                  BITS Pilani APOGEE Autonomous Survey
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  Centimeter RTK Waypoint Tracking &amp; Autonomous Aerial Photogrammetry
                </div>
              </div>

              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-bold text-[#f59e0b] flex items-center gap-2">
                <span className="text-base">🥇</span>
                <span>GOLD MEDAL AUTONOMOUS UAV</span>
              </div>

              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                Aero-116 // 25 km
              </div>
            </div>

            {/* Record 3: Robo Arena 2.0 Host Lab */}
            <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#121518] px-3 sm:px-4 rounded transition-colors group">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#9ca3af]" />
                <span className="font-bold text-[#f0f2f5]">SEASON 2025</span>
              </div>
              
              <div className="md:col-span-5">
                <div className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] group-hover:text-white transition-colors">
                  Robo Arena 2.0 National Tournament
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  Official Host Lab · Engineered 4 Arena Obstacle Courses &amp; Combat Pit Safety
                </div>
              </div>

              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-bold text-[#f0f2f5] flex items-center gap-2">
                <span className="text-base">🥈</span>
                <span>HOST LAB &amp; TRACK ARCHITECTURE</span>
              </div>

              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                4 Courses Deployed
              </div>
            </div>

            {/* Record 4: NIT Warangal Technozion */}
            <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#121518] px-3 sm:px-4 rounded transition-colors group">
              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#e05638]" />
                <span className="font-bold text-[#f0f2f5]">SEASON 2024</span>
              </div>
              
              <div className="md:col-span-5">
                <div className="font-heading font-bold text-base sm:text-lg text-[#f0f2f5] group-hover:text-white transition-colors">
                  NIT Warangal Technozion Combat
                </div>
                <div className="font-sans text-xs text-[#9ca3af] mt-0.5">
                  Featherweight Kinetic Strike Division · Semi-Final Knockout
                </div>
              </div>

              <div className="md:col-span-3 font-mono text-xs sm:text-sm font-bold text-[#e05638] flex items-center gap-2">
                <span className="text-base">🥉</span>
                <span>PODIUM BRONZE LAUREL</span>
              </div>

              <div className="md:col-span-2 font-mono text-xs text-[#9ca3af] md:text-right">
                Strike-30 // 30kg
              </div>
            </div>

          </div>

          <div className="pt-6 border-t border-[#22262a] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#9ca3af]">
              CAMPAIGN ARCHIVE: 27 NATIONAL PODIUMS (2025 – 2026)
            </span>
            <Link
              href="/arena"
              className="btn-actuator w-full sm:w-auto"
            >
              <span>BROWSE ALL 27 CHAMPIONSHIPS</span>
              <span className="text-[#f59e0b]">→</span>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
