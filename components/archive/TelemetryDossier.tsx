"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NarutoIcon from "@/components/ui/NarutoIcon";

const ATMEGA_C_CODE = `/**
 * @file atmega_pid_core.c
 * @foundry AIRBOTS Foundry Room B-321 // VNRVJIET
 * @target ATmega328P (16.000 MHz Crystal)
 * @author Ishanth Kulkarni (Embedded Firmware Lead)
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

const TELEMETRY_METRICS = [
  { label: "LOOP FREQUENCY", value: "400.0 Hz", unit: "CTC Timer1 ISR", accent: "text-sharingan-red" },
  { label: "DISCRETE PID GAINS", value: "Kp 0.95 // Ki 0.14 // Kd 0.71", unit: "Q8.8 Fixed Point", accent: "text-chakra-gold" },
  { label: "OPTICAL TARGET LOCK", value: "3-AXIS GIMBAL // 60 FPS", unit: "Ocular Sensor Array", accent: "text-sharingan-red", icon: "/assets/naruto_svgs/Sharingan_triple.svg" },
  { label: "DRONE FLIGHT MODE", value: "WAYPOINT CRUISE", unit: "RTK GNSS Fixed", accent: "text-chakra-orange" },
  { label: "BRUSHLESS MOTOR", value: "6520 RPM", unit: "A2212 1400KV", accent: "text-editorial" },
  { label: "POWER TELEMETRY", value: "11.84V // 24.2A", unit: "3S LiPo 45C", accent: "text-chakra-orange" },
];

export default function TelemetryDossier() {
  const [showRawCode, setShowRawCode] = useState(false);

  return (
    <section id="telemetry" className="relative w-full bg-void py-32 px-6 md:px-16 z-20">
      
      {/* Section Header */}
      <div className="max-w-[1400px] mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <span className="font-mono text-xs tracking-[0.25em] text-sharingan-red uppercase block mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sharingan-red animate-pulse" />
            03 // LIVE HARDWARE TELEMETRY
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-editorial tracking-tight">
            Kernel Telemetry
          </h2>
        </div>
        <p className="font-mono text-xs text-editorial/70 max-w-md leading-relaxed">
          Calibrated flight and control-loop metrics from Room B-321 bench runs. Live sub-millisecond polling across avionics, ESCs, and bare-metal ATmega kernels.
        </p>
      </div>

      {/* Graphical Telemetry Cards */}
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {TELEMETRY_METRICS.map((metric, idx) => (
          <div
            key={idx}
            className="bg-shinobi-card p-8 flex flex-col justify-between min-h-[160px] border border-chakra-orange/20 hover:border-sharingan-red group hover:[box-shadow:0_0_25px_rgba(255,30,39,0.25)] transition-all relative overflow-hidden"
          >
            {metric.icon && (
              <div className="absolute -right-4 -bottom-4 w-28 h-28 opacity-[0.07] group-hover:opacity-[0.16] transition-opacity pointer-events-none">
                <NarutoIcon src={metric.icon} alt="" className="w-full h-full object-contain" />
              </div>
            )}
            <div className="flex items-center justify-between mb-4 font-mono text-[10px] tracking-[0.2em] text-editorial/50 uppercase relative z-10">
              <span className="flex items-center gap-2">
                {metric.icon && (
                  <span className="w-4 h-4 inline-block opacity-85 group-hover:opacity-100 transition-opacity">
                    <NarutoIcon src={metric.icon} alt="" className="w-full h-full object-contain" />
                  </span>
                )}
                <span>{metric.label}</span>
              </span>
              <span className="w-2 h-2 rounded-full bg-chakra-orange animate-pulse" />
            </div>

            <div className="relative z-10">
              <span className={`font-mono text-xl sm:text-2xl font-bold tracking-tight block mb-1 ${metric.accent}`}>
                {metric.value}
              </span>
              <span className="font-mono text-[10px] text-editorial/60 uppercase tracking-wider">
                {metric.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Hardware Performance Radar Dossier */}
      <div className="max-w-[1400px] mx-auto mb-12 bg-shinobi-card border border-chakra-orange/25 p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-10 [box-shadow:0_0_35px_rgba(255,107,0,0.15)]">
        <div className="max-w-xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-2 h-2 bg-sharingan-red [clip-path:polygon(0_0,100%_50%,0_100%)]" />
            <span className="font-mono text-[10px] tracking-[0.25em] text-chakra-gold uppercase">
              BENCHMARK DOSSIER // 5-AXIS RADAR
            </span>
          </div>
          <h3 className="font-serif text-3xl md:text-4xl text-editorial tracking-tight mb-4">
            Kinetic & Sensor Calibration
          </h3>
          <p className="font-mono text-xs text-editorial/75 leading-relaxed mb-6">
            Multi-axis bench qualification measuring kinetic inertia, 400Hz CTC ISR loop responsiveness, thermal dissipation under 45C LiPo surge, and AR500 armor rigidity.
          </p>
          <div className="grid grid-cols-2 gap-4 font-mono text-[11px] text-editorial/70">
            <div className="border-l-2 border-sharingan-red pl-3">
              <span className="text-editorial font-bold block">15.0 KG CLASS</span>
              <span>Combat Kinetic Energy Limit</span>
            </div>
            <div className="border-l-2 border-chakra-orange pl-3">
              <span className="text-editorial font-bold block">&lt; 2.5 ms</span>
              <span>Closed-Loop Sensor Latency</span>
            </div>
          </div>
        </div>

        {/* Optical Radar Chart Graphic */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center bg-void/60 rounded-full border border-chakra-orange/30 p-4 shadow-inner [box-shadow:0_0_30px_rgba(255,30,39,0.2)]">
          <img
            src="/assets/naruto_svgs/Sasuke_Stats.svg"
            alt="Hardware 5-Axis Radar Benchmark"
            className="w-full h-full object-contain filter invert opacity-85 hover:opacity-100 transition-opacity"
          />
          {/* Central Target Acquisition Aperture */}
          <div className="absolute w-12 h-12 pointer-events-none opacity-80">
            <NarutoIcon
              src="/assets/naruto_svgs/Mangekyou_Sharingan_Shin.svg"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Optional Collapsed Code Inspector */}
      <div className="max-w-[1400px] mx-auto">
        <button
          onClick={() => setShowRawCode((prev) => !prev)}
          className="group px-6 py-3 bg-shinobi-card text-editorial/80 hover:text-editorial font-mono text-xs tracking-[0.2em] uppercase transition-all flex items-center gap-3 border border-chakra-orange/20 hover:border-sharingan-red hover:[box-shadow:0_0_20px_rgba(255,30,39,0.3)]"
        >
          <span className="w-2 h-2 bg-sharingan-red [clip-path:polygon(0_0,100%_50%,0_100%)] group-hover:rotate-90 transition-transform" />
          <span>{showRawCode ? "HIDE BARE-METAL C KERNEL" : "INSPECT BARE-METAL C KERNEL"}</span>
          <span className="text-chakra-orange font-mono text-[10px]">
            {showRawCode ? "[COLLAPSE]" : "[EXPAND ATMEGA328P SOURCE]"}
          </span>
        </button>

        <AnimatePresence>
          {showRawCode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6 bg-[#060509] p-6 md:p-8 border border-chakra-orange/25 relative overflow-hidden [box-shadow:0_0_35px_rgba(255,107,0,0.15)]"
            >
              {/* Technical Fuinjutsu Circuit Watermark */}
              <div className="absolute -right-12 -bottom-12 w-80 h-80 opacity-[0.06] pointer-events-none select-none">
                <img 
                  src="/assets/naruto_svgs/Sasuke_invocation_arms.svg" 
                  alt="" 
                  className="w-full h-full object-contain filter invert" 
                />
              </div>

              <div className="flex items-center justify-between pb-4 mb-4 border-b border-chakra-orange/20 font-mono text-[10px] text-editorial/50 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-chakra-orange animate-pulse" />
                  <span className="text-editorial">src/firmware/atmega_pid_core.c</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-chakra-gold">AVR-GCC // 16MHz</span>
                  <span className="text-sharingan-red">400Hz CTC ISR</span>
                </div>
              </div>
              <pre className="font-mono text-xs text-editorial/90 leading-relaxed overflow-x-auto max-h-[360px] overflow-y-auto pr-2 select-text relative z-10">
                <code>{ATMEGA_C_CODE}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </section>
  );
}
