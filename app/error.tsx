"use client";

import TelemetryErrorSystem from "@/components/feedback/TelemetryErrorSystem";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <TelemetryErrorSystem
      state="500"
      customMessage={error.message || "An unhandled runtime error occurred in the proving ground core."}
      onReset={reset}
    />
  );
}
