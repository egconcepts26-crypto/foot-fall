"use client";

import { useState, type ReactNode } from "react";
import { LaunchScreen } from "@/components/LaunchScreen";

/**
 * Site stays mounted under the launch overlay so `#brand-film` exists.
 * Fingerprint click unlocks audio in the same user gesture (required for sound).
 */
export function LaunchGate({ children }: { children: ReactNode }) {
  const [entered, setEntered] = useState(false);

  function handleEnter() {
    const film = document.getElementById(
      "brand-film",
    ) as HTMLVideoElement | null;
    if (film) {
      // Unlock audio once from this gesture — start unmuted; later mute/pause stays under user control
      film.muted = false;
      film.defaultMuted = false;
      film.volume = 1;
      film.loop = true;
      try {
        film.removeAttribute("muted");
      } catch {
        /* ignore */
      }
      void film.play().catch(() => undefined);
    }
    window.dispatchEvent(new Event("ff-entered"));
    setEntered(true);
  }

  return (
    <>
      {children}
      {!entered ? <LaunchScreen onEnter={handleEnter} /> : null}
    </>
  );
}
