"use client";

import React, { useState } from "react";
import { Link } from "next-view-transitions";

export type ErrorStateType =
  | "404"
  | "500"
  | "502"
  | "503"
  | "504"
  | "403"
  | "401"
  | "OFFLINE"
  | "SESSION_EXPIRED"
  | "INVALID_LINK"
  | "API_FAILURE"
  | "VALIDATION_FAILURE";

export interface ErrorConfig {
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  faultCode: string;
  diagnostics: string[];
  primaryAction: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
  secondaryAction?: {
    label: string;
    href?: string;
    onClick?: () => void;
  };
}

export const ERROR_STATES: Record<ErrorStateType, ErrorConfig> = {
  "404": {
    code: "404",
    badge: "SECTOR NOT FOUND",
    title: "Sector Coordinate Unresolved",
    subtitle: "ROOM B-321 // GRID NAVIGATOR",
    description: "The requested telemetry node or page route does not exist in the active proving ground registry. The node may have been decommissioned or relocated.",
    faultCode: "ERR_SECTOR_UNRESOLVED_0x00404",
    diagnostics: [
      "REQUEST_URI: UNMATCHED ROUTE PATTERN",
      "ACTIVE CHAPTERS: /ARENA, /ARSENAL, /TELEMETRY, /CADRE-INTAKE, /PORTAL",
      "ROUTER: NEXT_APP_ROUTER_FALLBACK_ENGAGED"
    ],
    primaryAction: { label: "RETURN TO PROVING GROUND", href: "/" },
    secondaryAction: { label: "INSPECT CHAPTER REGISTRY", href: "/arsenal" }
  },
  "500": {
    code: "500",
    badge: "CORE ENGINE FAULT",
    title: "Internal Compute Cluster Error",
    subtitle: "SYSTEM KERNEL EXCEPTION",
    description: "An unexpected runtime failure occurred in the foundry computation pipeline. The fault telemetry has been logged and dispatched to the systems desk.",
    faultCode: "ERR_CORE_KERNEL_PANIC_0x00500",
    diagnostics: [
      "RUNTIME: UNHANDLED EXCEPTION IN SSR COMPILATION",
      "PROCESS: ISOLATED WORKER THREAD TERMINATED",
      "TELEMETRY DESK: BEACON DISPATCHED TO ROOM B-321"
    ],
    primaryAction: { label: "RELOAD SYSTEM CORE", onClick: () => window.location.reload() },
    secondaryAction: { label: "RETURN HOME", href: "/" }
  },
  "502": {
    code: "502",
    badge: "INVERTER BUS FAULT",
    title: "Bad Upstream Gateway",
    subtitle: "CAN-BUS PROXY DESYNCHRONIZATION",
    description: "The edge proxy received an invalid or corrupt response from upstream foundry microservices. Microcontroller telemetry stream dropped.",
    faultCode: "ERR_PROXY_BAD_GATEWAY_0x00502",
    diagnostics: [
      "UPSTREAM: RESPONSE HEADER PARSE FAILURE",
      "CAN_INTERFACE: SOCKET CAN0 UNRESPONSIVE",
      "RETRY STRATEGY: EXPONENTIAL BACKOFF RECONNECT"
    ],
    primaryAction: { label: "RE-ESTABLISH PROXY HANDSHAKE", onClick: () => window.location.reload() },
    secondaryAction: { label: "PING SYSTEM STATUS", href: "/telemetry" }
  },
  "503": {
    code: "503",
    badge: "FACILITY OVERHAUL",
    title: "Service Temporarily Unavailable",
    subtitle: "SCHEDULED HARDWARE MAINTENANCE",
    description: "The proving ground servers are undergoing scheduled diagnostic calibrations and firmware provisioning. Normal telemetry will resume momentarily.",
    faultCode: "ERR_FOUNDRY_MAINTENANCE_0x00503",
    diagnostics: [
      "STATUS: RIG RE-CALIBRATION IN PROGRESS",
      "EXPECTED RESUMPTION: ESTIMATED < 15 MINUTES",
      "CADRE DESK: ON-SITE AT ROOM B-321 VNRVJIET"
    ],
    primaryAction: { label: "CHECK RE-OPENING STATUS", onClick: () => window.location.reload() },
    secondaryAction: { label: "READ DOCUMENTATION", href: "/legal" }
  },
  "504": {
    code: "504",
    badge: "RADIO LINK TIMEOUT",
    title: "Gateway Telemetry Timeout",
    subtitle: "RF 915MHZ PACKET PROPAGATION FAILURE",
    description: "The gateway upstream server failed to respond within the calibrated timeout window. Real-time telemetry packet stream halted.",
    faultCode: "ERR_RF_LINK_TIMEOUT_0x00504",
    diagnostics: [
      "TIMEOUT THRESHOLD: 30000MS EXCEEDED",
      "TELEMETRY BUFFER: 0 PACKETS RECEIVED",
      "LINK LOSS COUNTER: ATTEMPT 1/3"
    ],
    primaryAction: { label: "RETRY TELEMETRY STREAM", onClick: () => window.location.reload() },
    secondaryAction: { label: "INSPECT TELEMETRY DASHBOARD", href: "/telemetry" }
  },
  "403": {
    code: "403",
    badge: "CLEARANCE RESTRICTED",
    title: "Access Clearance Denied",
    subtitle: "SECURITY LEVEL INSUFFICIENT",
    description: "Your operative credentials do not possess clearance for this compartment. Access requires Level-3 Directorate or Application Reviewer privileges.",
    faultCode: "ERR_CLEARANCE_UNAUTHORIZED_0x00403",
    diagnostics: [
      "REQUIRED ROLE: ADMIN | APPLICATION_REVIEWER | COMMITTEE",
      "CURRENT SESSION: OPERATIVE RESTRICTED",
      "AUDIT TRAIL: EVENT LOGGED TO ROOM B-321 SECURITY LEDGER"
    ],
    primaryAction: { label: "REQUEST ELEVATED CLEARANCE", href: "/login" },
    secondaryAction: { label: "RETURN TO PUBLIC SECTORS", href: "/" }
  },
  "401": {
    code: "401",
    badge: "AUTHENTICATION REQUIRED",
    title: "Operative Sign-In Required",
    subtitle: "TERMINAL LOCK ACTIVE",
    description: "This workstation requires biometric or keycard authentication. Please enter your operative credentials at the access portal.",
    faultCode: "ERR_AUTH_CREDENTIALS_MISSING_0x00401",
    diagnostics: [
      "SESSION STATE: ANONYMOUS",
      "CHALLENGE: BEARER TOKEN NOT PRESENT IN REQUEST HEADERS",
      "SECURITY DESK: ROOM B-321 OPERATIVE AUTH"
    ],
    primaryAction: { label: "SIGN IN TO PORTAL", href: "/login" },
    secondaryAction: { label: "RETURN TO HOME", href: "/" }
  },
  "OFFLINE": {
    code: "OFFLINE",
    badge: "NETWORK LINK SEVERED",
    title: "Field Connection Offline",
    subtitle: "LOCAL AIR-GAP ENGAGED",
    description: "Your workstation has lost connection to the Internet. The proving ground offline telemetry cache is active, but live cloud updates are paused.",
    faultCode: "ERR_NETWORK_DISCONNECTED_0xOFFLINE",
    diagnostics: [
      "RADIO STATE: DISCONNECTED",
      "CACHE LAYER: SERVICE_WORKER_LOCAL_STORAGE ACTIVE",
      "AUTOMATIC RECONNECT: LISTENING FOR CARRIER SIGNAL"
    ],
    primaryAction: { label: "RE-TEST CONNECTION", onClick: () => window.location.reload() },
    secondaryAction: { label: "OFFLINE TELEMETRY VIEW", href: "/" }
  },
  "SESSION_EXPIRED": {
    code: "SESSION_EXPIRED",
    badge: "KEYCARD TIME-OUT",
    title: "Operative Session Expired",
    subtitle: "TOKEN LIFETIME DEPLETED",
    description: "Your secure encrypted session has expired due to operative inactivity. Please re-authenticate to renew your access token and resume workspace tasks.",
    faultCode: "ERR_JWT_LIFETIME_DEPLETED_0x00419",
    diagnostics: [
      "TTL: TOKEN LIFETIME ZEROED OUT",
      "INTEGRITY CHECK: PASSED (NATURAL EXPIRY)",
      "REVOCATION REASON: IDLE SECURITY ENFORCEMENT"
    ],
    primaryAction: { label: "RE-AUTHENTICATE NOW", href: "/login" },
    secondaryAction: { label: "DISMISS SESSION", href: "/" }
  },
  "INVALID_LINK": {
    code: "INVALID_LINK",
    badge: "CIPHER CORRUPTED",
    title: "Invitation Token Invalid or Expired",
    subtitle: "CRYPTOGRAPHIC CIPHER UNRECOGNIZED",
    description: "The magic link or task invitation token provided is either expired, already consumed, or corrupted. Please generate a fresh credential.",
    faultCode: "ERR_INVITE_TOKEN_CORRUPT_0x00410",
    diagnostics: [
      "TOKEN STATUS: EXPIRED OR REVOKED",
      "NONCE VERIFICATION: FAILED",
      "ISSUING AUTHORITY: AIRBOTS CANDIDATE INTAKE DESK"
    ],
    primaryAction: { label: "REQUEST NEW ACCESS CODE", href: "/cadre-intake" },
    secondaryAction: { label: "RETURN HOME", href: "/" }
  },
  "API_FAILURE": {
    code: "API_FAILURE",
    badge: "DATA BUS FAULT",
    title: "Telemetry Data Stream Interrupted",
    subtitle: "ENDPOINT RETURNED UNEXPECTED FORMAT",
    description: "An error occurred while transmitting data packets to the foundry API endpoint. Real-time telemetry records could not be refreshed.",
    faultCode: "ERR_API_STREAM_MALFORMED_0x00520",
    diagnostics: [
      "PAYLOAD: FAILED JSON SERIALIZATION",
      "HTTP STATUS: 422 UNPROCESSABLE ENTITY / CORRUPT SCHEMA",
      "FALLBACK: CACHED SYSTEM MEMORY DISPLAYED"
    ],
    primaryAction: { label: "RE-POLL DATA STREAM", onClick: () => window.location.reload() },
    secondaryAction: { label: "VIEW TELEMETRY", href: "/telemetry" }
  },
  "VALIDATION_FAILURE": {
    code: "VALIDATION_FAILURE",
    badge: "SPECIFICATION REJECTED",
    title: "Payload Validation Failed",
    subtitle: "SCHEMA COMPLIANCE ERROR",
    description: "One or more values submitted in the dossier did not pass the engineering validation rules. Review the highlighted fields and resubmit.",
    faultCode: "ERR_PAYLOAD_VALIDATION_SCHEMA_0x00422",
    diagnostics: [
      "FIELD: MISSING OR MALFORMED PARAMETERS",
      "RULES: SCHEMA_ORG / FOUNDRY SPEC COMPLIANCE FAILED",
      "REMEDY: VERIFY INPUT TYPES AND RE-ENGAGE"
    ],
    primaryAction: { label: "REVISE SUBMISSION", onClick: () => window.history.back() },
    secondaryAction: { label: "CONTACT FOUNDRY DESK", href: "/cadre-intake" }
  }
};

export default function TelemetryErrorSystem({
  state = "404",
  customMessage,
  onReset
}: {
  state?: ErrorStateType;
  customMessage?: string;
  onReset?: () => void;
}) {
  const config = ERROR_STATES[state] || ERROR_STATES["404"];
  const [copied, setCopied] = useState(false);

  const copyDiagnostic = () => {
    const text = `AIRBOTS TELEMETRY FAULT REPORT\nCode: ${config.code}\nFault: ${config.faultCode}\n${config.diagnostics.join("\n")}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full min-h-[80vh] flex items-center justify-center p-4 sm:p-8 select-none">
      <div className="w-full max-w-3xl airbots-glass-panel border border-[#2c3238] rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#e05638] to-transparent opacity-80" />

        {/* Top Header Tag */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#22262a]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#e05638] shadow-[0_0_10px_#e05638] animate-pulse" />
            <span className="font-mono text-xs text-[#e05638] uppercase tracking-[0.2em] font-bold">
              {config.badge}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#9ca3af] tracking-widest uppercase">
            AIRBOTS // ROOM B-321 TELEMETRY
          </span>
        </div>

        {/* Hero Code & Title */}
        <div className="py-8 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <div>
            <h1 className="font-heading font-black text-6xl sm:text-7xl md:text-8xl text-[#f0f2f5] tracking-tight leading-none">
              {config.code}
            </h1>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#f0f2f5] mt-2 tracking-tight">
              {config.title}
            </h2>
            <p className="font-mono text-xs text-[#e05638] tracking-[0.16em] uppercase mt-1">
              {config.subtitle}
            </p>
          </div>
          <div className="text-right">
            <span className="font-mono text-[10px] text-[#9ca3af] tracking-widest uppercase block">
              STATUS CLASSIFICATION
            </span>
            <span className="font-mono text-xs text-[#f0f2f5] font-semibold uppercase px-2.5 py-1 bg-[#131619] border border-[#2c3238] rounded mt-1 inline-block">
              {config.faultCode}
            </span>
          </div>
        </div>

        {/* Description Body */}
        <p className="font-sans text-sm sm:text-base text-[#9ca3af] leading-relaxed pb-8">
          {customMessage || config.description}
        </p>

        {/* Terminal Diagnostic Ledger */}
        <div className="bg-[#080a0c] border border-[#22262a] rounded-xl p-4 sm:p-5 font-mono text-xs text-[#9ca3af] flex flex-col gap-2 mb-8">
          <div className="flex items-center justify-between border-b border-[#1c2024] pb-2 text-[10px] tracking-wider text-[#6b7280]">
            <span>SYSTEM DIAGNOSTIC STREAM</span>
            <button
              onClick={copyDiagnostic}
              className="text-[#e05638] hover:text-[#ff6432] transition-colors cursor-pointer"
            >
              {copied ? "[ COPIED TO CLIPBOARD ]" : "[ COPY DIAGNOSTIC ]"}
            </button>
          </div>
          {config.diagnostics.map((line, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-[#e05638] font-bold">›</span>
              <span className="text-[#d1d5db]">{line}</span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#22262a]">
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {config.primaryAction.href ? (
              <Link
                href={config.primaryAction.href}
                className="w-full sm:w-auto text-center font-mono text-xs uppercase tracking-widest font-bold px-6 py-3 bg-[#e05638] hover:bg-[#ff6432] text-white rounded-lg transition-colors shadow-lg cursor-pointer"
              >
                {config.primaryAction.label}
              </Link>
            ) : (
              <button
                onClick={onReset || config.primaryAction.onClick}
                className="w-full sm:w-auto text-center font-mono text-xs uppercase tracking-widest font-bold px-6 py-3 bg-[#e05638] hover:bg-[#ff6432] text-white rounded-lg transition-colors shadow-lg cursor-pointer"
              >
                {config.primaryAction.label}
              </button>
            )}

            {config.secondaryAction && (
              config.secondaryAction.href ? (
                <Link
                  href={config.secondaryAction.href}
                  className="w-full sm:w-auto text-center font-mono text-xs uppercase tracking-widest px-5 py-3 bg-[#131619] hover:bg-[#1a1e22] text-[#f0f2f5] border border-[#2c3238] rounded-lg transition-colors cursor-pointer"
                >
                  {config.secondaryAction.label}
                </Link>
              ) : (
                <button
                  onClick={config.secondaryAction.onClick}
                  className="w-full sm:w-auto text-center font-mono text-xs uppercase tracking-widest px-5 py-3 bg-[#131619] hover:bg-[#1a1e22] text-[#f0f2f5] border border-[#2c3238] rounded-lg transition-colors cursor-pointer"
                >
                  {config.secondaryAction.label}
                </button>
              )
            )}
          </div>

          <span className="font-mono text-[10px] text-[#6b7280] tracking-widest uppercase">
            SECURE TERMINAL // B-321
          </span>
        </div>
      </div>
    </div>
  );
}
