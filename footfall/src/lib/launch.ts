/** Official launch moment — 15 December 2026, 10:00 Asia/Dubai (UTC+4). */
export const LAUNCH_AT = new Date("2026-12-15T06:00:00.000Z");

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

export function getCountdown(now = new Date()): CountdownParts {
  const diff = Math.max(0, LAUNCH_AT.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    done: diff <= 0,
  };
}

export function pad2(n: number) {
  return String(n).padStart(2, "0");
}
