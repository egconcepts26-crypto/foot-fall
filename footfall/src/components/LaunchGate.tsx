"use client";

import { useState, type ReactNode } from "react";
import { LaunchScreen } from "@/components/LaunchScreen";

/**
 * Shows the fingerprint launch screen on every full page load / refresh.
 * After enter, in-app navigation keeps the site open until the next refresh.
 */
export function LaunchGate({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);

  if (!entered) {
    return <LaunchScreen onEnter={() => setEntered(true)} />;
  }

  return <>{children}</>;
}
