"use client";

import React, { useState, useEffect, useRef } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const ATMEGA_SOURCE = `/**
 * @file atmega_pid_core.c
 * @foundry AIRBOTS Foundry Room B-321 // VNRVJIET
 * @target ATmega328P (16.000 MHz Crystal)
 * @author AIRBOTS Embedded Firmware Team
 * @brief Discrete PID loop executed at 400Hz via Timer1 CTC Interrupt
 */

#include <avr/io.h>
#include <avr/interrupt.h>
#include <stdint.h>

#define KP_SCALED  245   // Q8.8 fixed-point proportional gain
#define KI_SCALED   38   // Q8.8 fixed-point integral gain
#define KD_SCALED  182   // Q8.8 fixed-point derivative gain
#define INTEGRAL_MAX  25000L
#define INTEGRAL_MIN -25000L

volatile int16_t  target_setpoint   = 0;
volatile int16_t  measured_position = 0;
volatile int32_t  integral_sum      = 0;
volatile int16_t  prev_error        = 0;

ISR(TIMER1_COMPA_vect) {
    int16_t error = target_setpoint - measured_position;
    integral_sum += (int32_t)error;
    if (integral_sum > INTEGRAL_MAX) integral_sum = INTEGRAL_MAX;
    else if (integral_sum < INTEGRAL_MIN) integral_sum = INTEGRAL_MIN;

    int16_t derivative = error - prev_error;
    prev_error = error;

    int32_t p_term = ((int32_t)error * KP_SCALED);
    int32_t i_term = (integral_sum * KI_SCALED) >> 4;
    int32_t d_term = ((int32_t)derivative * KD_SCALED);
    int32_t raw_output = (p_term + i_term + d_term) >> 8;

    if (raw_output > 255) raw_output = 255;
    else if (raw_output < -255) raw_output = -255;

    if (raw_output >= 0) {
        PORTD |= (1 << PD4);
        OCR2A = (uint8_t)raw_output;
    } else {
        PORTD &= ~(1 << PD4);
        OCR2A = (uint8_t)(-raw_output);
    }
}`;

export default function TelemetryPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [kp, setKp] = useState(0.95);
  const [ki, setKi] = useState(0.14);
  const [kd, setKd] = useState(0.71);
  const [activeTab, setActiveTab] = useState<"oscilloscope" | "firmware">("oscilloscope");
  const [copied, setCopied] = useState(false);

  // Live Oscilloscope Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid background in subtle aqua
      ctx.strokeStyle = "rgba(139, 215, 210, 0.08)";
      ctx.lineWidth = 1;
      const gridSize = 30;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Center reference axis
      const midY = canvas.height / 2;
      ctx.strokeStyle = "rgba(255, 240, 198, 0.2)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(canvas.width, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Dynamic PID error curve in Coral (#ff8d51)
      ctx.strokeStyle = "#ff8d51";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#ff8d51";
      ctx.shadowBlur = 10;
      ctx.beginPath();

      const frequency = 0.04 * (1 + kp * 0.8);
      const damping = 0.012 * (1 + kd * 1.5);
      const bias = ki * 12;

      for (let x = 0; x < canvas.width; x++) {
        const decay = Math.exp(-damping * (x % 240));
        const osc = Math.sin((x + time * 3) * frequency);
        const y = midY - (decay * osc * (canvas.height * 0.35)) + bias;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Secondary setpoint response line in Aqua (#8bd7d2)
      ctx.strokeStyle = "#8bd7d2";
      ctx.lineWidth = 1.8;
      ctx.shadowColor = "#8bd7d2";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      for (let x = 0; x < canvas.width; x++) {
        const osc = Math.cos((x + time * 2) * 0.02) * 20;
        const y = midY + osc;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      time += 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [kp, ki, kd]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(ATMEGA_SOURCE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="w-full min-h-screen bg-transparent text-[#fff0c6] font-mono relative overflow-x-hidden select-none">
      <Header />

      {/* Hero Header */}
      <section className="pt-28 sm:pt-32 pb-8 sm:pb-10 px-4 sm:px-8 md:px-16 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 sm:pb-8 border-b border-[#8bd7d2]/20">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff8d51] animate-pulse" />
              <span className="font-mono text-[10px] sm:text-xs tracking-[0.25em] text-[#8bd7d2] uppercase font-semibold">
                ROOM B-321 // LIVE KERNEL COMMAND CENTER
              </span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-6xl md:text-7xl text-white tracking-tight">
              Live Telemetry
            </h1>
          </div>
          <div className="flex items-center gap-3 sm:gap-4 bg-[#132225] border border-[#8bd7d2]/30 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 w-fit">
            <span className="w-2.5 h-2.5 rounded-full bg-[#8bd7d2] animate-ping" />
            <div className="flex flex-col">
              <span className="text-[10px] text-[#8bd7d2]/70 uppercase">SAMPLING CLOCK</span>
              <span className="text-xs text-[#fff0c6] font-bold">400.00 Hz CTC ISR</span>
            </div>
          </div>
        </div>
      </section>

      {/* Real-Time Live Meters Strip */}
      <section className="px-4 sm:px-8 md:px-16 pb-8 sm:pb-12 max-w-[1440px] mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: "BUS VOLTAGE", value: "22.20 V", sub: "6S LiPo 100C Peak", color: "text-[#8bd7d2]" },
            { label: "DRUM VELOCITY", value: "6,520 RPM", sub: "Tungsten Kinetic Rotor", color: "text-[#ff8d51]" },
            { label: "SENSOR LATENCY", value: "1.42 ms", sub: "Closed-Loop ADC Roundtrip", color: "text-[#32a0a1]" },
            { label: "CAMPUS GNSS", value: "17.5385° N", sub: "78.3860° E // VNR Lab", color: "text-[#fff0c6]" },
          ].map((m, i) => (
            <div key={i} className="clean-card p-4 sm:p-5 rounded-xl">
              <span className="text-[10px] text-[#8bd7d2]/70 uppercase tracking-wider block mb-1">{m.label}</span>
              <span className={`text-xl sm:text-2xl font-bold font-mono ${m.color} block mb-1`}>{m.value}</span>
              <span className="text-[10px] text-[#fff0c6]/60 font-mono">{m.sub}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Main Interactive Stage: Oscilloscope & Firmware Explorer */}
      <section className="px-4 sm:px-8 md:px-16 pb-20 sm:pb-32 max-w-[1440px] mx-auto relative z-10">
        <div className="clean-card p-5 sm:p-7 md:p-8 rounded-2xl">
          
          {/* Top Switcher Tabs */}
          <div className="flex justify-between items-center pb-6 mb-6 border-b border-[#8bd7d2]/15">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab("oscilloscope")}
                className={`px-5 py-2.5 rounded-lg font-mono text-xs tracking-wider uppercase transition-all font-semibold ${
                  activeTab === "oscilloscope"
                    ? "bg-[#ff8d51] text-[#0c1618] shadow-[0_2px_16px_rgba(255,141,81,0.35)]"
                    : "bg-[#0c1618] text-[#8bd7d2] hover:text-white border border-[#8bd7d2]/20"
                }`}
              >
                LIVE OSCILLOSCOPE [PID]
              </button>
              <button
                onClick={() => setActiveTab("firmware")}
                className={`px-5 py-2.5 rounded-lg font-mono text-xs tracking-wider uppercase transition-all font-semibold ${
                  activeTab === "firmware"
                    ? "bg-[#ff8d51] text-[#0c1618] shadow-[0_2px_16px_rgba(255,141,81,0.35)]"
                    : "bg-[#0c1618] text-[#8bd7d2] hover:text-white border border-[#8bd7d2]/20"
                }`}
              >
                BARE-METAL C KERNEL
              </button>
            </div>

            <div className="hidden sm:flex items-center gap-2 text-[10px] text-[#8bd7d2]/70 font-mono">
              <span className="w-2 h-2 rounded-full bg-[#8bd7d2] animate-pulse" />
              <span>INTERRUPT VECTOR: TIMER1_COMPA</span>
            </div>
          </div>

          {activeTab === "oscilloscope" ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left 8 Cols: Canvas Oscilloscope */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <div className="relative w-full aspect-[16/9] bg-[#0c1618] rounded-xl border border-[#8bd7d2]/20 overflow-hidden">
                  <canvas ref={canvasRef} width={800} height={450} className="w-full h-full block" />
                  
                  {/* Legend Overlay */}
                  <div className="absolute top-4 left-4 flex items-center gap-4 bg-[#132225]/90 rounded-lg px-3.5 py-1.5 text-[10px] border border-[#8bd7d2]/20">
                    <span className="flex items-center gap-1.5 text-[#ff8d51] font-semibold">
                      <span className="w-2.5 h-1 bg-[#ff8d51] rounded-full" />
                      ERROR DERIVATIVE
                    </span>
                    <span className="flex items-center gap-1.5 text-[#8bd7d2] font-semibold">
                      <span className="w-2.5 h-1 bg-[#8bd7d2] rounded-full" />
                      SETPOINT TARGET
                    </span>
                  </div>
                </div>
                <p className="font-mono text-xs text-[#fff0c6]/70 leading-relaxed">
                  Real-time step-response at 400Hz closed-loop frequency. Adjust the discrete gains on the right to observe dynamic overshoot damping and settling convergence.
                </p>
              </div>

              {/* Right 4 Cols: Interactive PID Gain Sliders */}
              <div className="lg:col-span-4 p-6 rounded-xl bg-[#0c1618] border border-[#8bd7d2]/20 flex flex-col gap-6">
                <div>
                  <span className="text-[10px] text-[#ff8d51] tracking-wider uppercase block mb-1 font-bold">
                    TUNING CONTROLS
                  </span>
                  <h3 className="font-sans font-bold text-xl text-white tracking-tight">
                    Discrete Loop Gains
                  </h3>
                </div>

                {/* Slider Kp */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#8bd7d2] font-semibold">PROPORTIONAL (Kp)</span>
                    <span className="text-[#fff0c6] font-bold">{kp.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2.5"
                    step="0.05"
                    value={kp}
                    onChange={(e) => setKp(parseFloat(e.target.value))}
                    className="w-full accent-[#8bd7d2] cursor-pointer"
                  />
                  <span className="text-[10px] text-[#fff0c6]/50">Immediate error response sensitivity</span>
                </div>

                {/* Slider Ki */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#32a0a1] font-semibold">INTEGRAL (Ki)</span>
                    <span className="text-[#fff0c6] font-bold">{ki.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.0"
                    max="1.0"
                    step="0.02"
                    value={ki}
                    onChange={(e) => setKi(parseFloat(e.target.value))}
                    className="w-full accent-[#32a0a1] cursor-pointer"
                  />
                  <span className="text-[10px] text-[#fff0c6]/50">Eliminates steady-state tracking error</span>
                </div>

                {/* Slider Kd */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#ff8d51] font-semibold">DERIVATIVE (Kd)</span>
                    <span className="text-[#fff0c6] font-bold">{kd.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="2.0"
                    step="0.05"
                    value={kd}
                    onChange={(e) => setKd(parseFloat(e.target.value))}
                    className="w-full accent-[#ff8d51] cursor-pointer"
                  />
                  <span className="text-[10px] text-[#fff0c6]/50">Damps high-velocity oscillation</span>
                </div>

                <button
                  onClick={() => { setKp(0.95); setKi(0.14); setKd(0.71); }}
                  className="w-full py-2.5 bg-[#132225] border border-[#8bd7d2]/30 text-[#8bd7d2] hover:text-[#fff0c6] text-xs uppercase tracking-wider font-semibold rounded-lg transition-colors mt-2"
                >
                  RESET TO BENCH DEFAULTS
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] text-[#8bd7d2] uppercase tracking-wider font-semibold">
                  TARGET: ATMEGA328P // FLASH: 32KB // SRAM: 2KB
                </span>
                <button
                  onClick={handleCopyCode}
                  className="clean-btn-primary px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded"
                >
                  {copied ? "COPIED TO CLIPBOARD!" : "COPY C SOURCE"}
                </button>
              </div>
              <pre className="p-6 bg-[#0c1618] border border-[#8bd7d2]/20 rounded-xl overflow-x-auto text-xs text-[#fff0c6]/85 leading-relaxed max-h-[500px]">
                <code>{ATMEGA_SOURCE}</code>
              </pre>
            </div>
          )}

        </div>
      </section>

      {/* Capability Qualification Matrix */}
      <section className="px-4 sm:px-8 md:px-16 pb-20 sm:pb-32 max-w-[1440px] mx-auto relative z-10">
        <div className="clean-card p-6 sm:p-8 md:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[#ff8d51] uppercase block mb-2 font-bold">
              QUALIFICATION BENCHMARK // ROOM B-321
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight mb-4">
              5-Axis Robotic Capability
            </h2>
            <p className="font-mono text-xs text-[#fff0c6]/75 leading-relaxed mb-6">
              Qualification metrics across 5 critical engineering disciplines: Kinetic inertia, Closed-loop ISR responsiveness, High-C discharge thermals, Armor deflection, and Autonomous SLAM accuracy.
            </p>
            <div className="grid grid-cols-2 gap-4 font-mono text-xs">
              <div className="border-l-2 border-[#ff8d51] pl-3">
                <span className="text-white font-bold block text-sm">60 KG CLASS</span>
                <span className="text-[#8bd7d2]/70 text-[11px]">Kinetic Energy Standard</span>
              </div>
              <div className="border-l-2 border-[#8bd7d2] pl-3">
                <span className="text-white font-bold block text-sm">&lt; 1.5 ms</span>
                <span className="text-[#8bd7d2]/70 text-[11px]">Closed-Loop Latency</span>
              </div>
            </div>
          </div>

          {/* Clean Geometric Radar Infographic */}
          <div className="w-64 h-64 sm:w-72 sm:h-72 relative flex items-center justify-center p-4 bg-[#0c1618] rounded-2xl border border-[#8bd7d2]/20">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Radar Grid Polygons */}
              <polygon points="100,20 176,75 147,165 53,165 24,75" fill="none" stroke="rgba(139,215,210,0.15)" strokeWidth="1" />
              <polygon points="100,45 152,83 133,145 67,145 48,83" fill="none" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />
              <polygon points="100,70 128,90 118,125 82,125 72,90" fill="none" stroke="rgba(139,215,210,0.25)" strokeWidth="1" />
              
              {/* Axes */}
              <line x1="100" y1="100" x2="100" y2="20" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />
              <line x1="100" y1="100" x2="176" y2="75" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />
              <line x1="100" y1="100" x2="147" y2="165" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />
              <line x1="100" y1="100" x2="53" y2="165" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />
              <line x1="100" y1="100" x2="24" y2="75" stroke="rgba(139,215,210,0.2)" strokeWidth="1" />

              {/* Data Shape in Swatch Palette */}
              <polygon
                points="100,28 165,80 138,155 60,150 35,85"
                fill="rgba(255,141,81,0.2)"
                stroke="#ff8d51"
                strokeWidth="2"
              />
              {/* Vertices */}
              <circle cx="100" cy="28" r="3" fill="#8bd7d2" />
              <circle cx="165" cy="80" r="3" fill="#8bd7d2" />
              <circle cx="138" cy="155" r="3" fill="#8bd7d2" />
              <circle cx="60" cy="150" r="3" fill="#8bd7d2" />
              <circle cx="35" cy="85" r="3" fill="#8bd7d2" />

              {/* Labels */}
              <text x="100" y="14" textAnchor="middle" fill="#fff0c6" fontSize="7" fontFamily="monospace">POWER</text>
              <text x="180" y="78" textAnchor="start" fill="#fff0c6" fontSize="7" fontFamily="monospace">SPEED</text>
              <text x="150" y="176" textAnchor="middle" fill="#fff0c6" fontSize="7" fontFamily="monospace">TORQUE</text>
              <text x="50" y="176" textAnchor="middle" fill="#fff0c6" fontSize="7" fontFamily="monospace">SLAM</text>
              <text x="18" y="78" textAnchor="end" fill="#fff0c6" fontSize="7" fontFamily="monospace">PID</text>
            </svg>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
