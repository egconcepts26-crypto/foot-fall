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

      // Only start playback when the brand film is actually on screen
      // (same visibility gate as DeSousa). Off-screen unlock still
      // primes unmuted play for when the user scrolls into view.
      const rect = film.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      const ratio = rect.height > 0 ? visiblePx / rect.height : 0;
      if (ratio >= 0.35) {
        void film.play().catch(() => undefined);
      }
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
