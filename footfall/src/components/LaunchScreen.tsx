"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getCountdown, pad2, type CountdownParts } from "@/lib/launch";

type LaunchScreenProps = {
  onEnter: () => void;
};

/** Bright gold + bold — same weight for date & tagline; ! beats globals.css */
const goldText =
  "!text-[#f7d764] !font-black uppercase [text-shadow:0_0_16px_rgba(247,215,100,0.55),0_1px_2px_rgba(0,0,0,0.5)]";

/** Gold line + diamond flanks (exact mock style) */
function GoldFlank({
  children,
  className = "",
  lineClassName = "w-8 sm:w-14 md:w-20",
}: {
  children: ReactNode;
  className?: string;
  lineClassName?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-2 sm:gap-2.5 ${className}`}
    >
      <span
        className={`h-px shrink-0 bg-gradient-to-r from-transparent to-[#f7d764] ${lineClassName}`}
        aria-hidden
      />
      <span
        className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#f7d764] shadow-[0_0_8px_rgba(247,215,100,0.9)]"
        aria-hidden
      />
      <div className="min-w-0">{children}</div>
      <span
        className="h-[5px] w-[5px] shrink-0 rotate-45 bg-[#f7d764] shadow-[0_0_8px_rgba(247,215,100,0.9)]"
        aria-hidden
      />
      <span
        className={`h-px shrink-0 bg-gradient-to-l from-transparent to-[#f7d764] ${lineClassName}`}
        aria-hidden
      />
    </div>
  );
}

export function LaunchScreen({ onEnter }: LaunchScreenProps) {
  const [parts, setParts] = useState<CountdownParts>(() => getCountdown());
  const [isDesktop, setIsDesktop] = useState(false);

  // Matches Tailwind's md breakpoint (768px): landscape video on desktop, portrait otherwise
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const id = window.setInterval(() => setParts(getCountdown()), 1000);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.clearInterval(id);
    };
  }, []);

  const units = [
    { label: "DAYS", value: pad2(parts.days) },
    { label: "HOURS", value: pad2(parts.hours) },
    { label: "MINUTES", value: pad2(parts.minutes) },
    { label: "SECONDS", value: pad2(parts.seconds) },
  ];

  return (
    <div className="fixed inset-0 z-[300] box-border w-full overflow-hidden bg-[#001018]">
      {/* Background video: portrait on phones, landscape on desktop (only one is loaded) */}
      <video
        key={isDesktop ? "landscape" : "portrait"}
        className={`absolute inset-0 h-full w-full object-cover ${
          isDesktop ? "object-bottom" : "object-center"
        }`}
        src={isDesktop ? "/videos/launch-landscape.mp4" : "/videos/launch-portrait.mp4"}
        poster={
          isDesktop
            ? "/videos/launch-landscape-poster.jpg"
            : "/videos/launch-portrait-poster.jpg"
        }
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
      />
      <div
        className="relative z-10 mx-auto flex h-full w-full max-w-[26rem] flex-col items-center px-4 sm:max-w-xl sm:px-6 md:max-w-2xl lg:max-w-3xl"
        style={{
          /* Leave room so countdown + bottom glow stay fully visible */
          paddingTop: "max(3.25rem, calc(env(safe-area-inset-top) + 5vh))",
          paddingBottom:
            "max(3.5rem, calc(env(safe-area-inset-bottom) + 5.5vh))",
        }}
      >
        {/* —— TOP —— */}
        <header className="mt-[4.5vh] flex shrink-0 flex-col items-center text-center sm:mt-[3vh] md:mt-[2vh]">
          {/* Mobile: two lines — pushed a bit lower into the light rays */}
          <div className="mt-[7vh] flex flex-col items-center md:mt-0 md:hidden">
            <p className="!m-0 text-[clamp(0.55rem,2.8vw,0.72rem)] font-medium uppercase tracking-[0.28em] !text-white">
              Officially launching on the
            </p>
            <GoldFlank className="mt-2" lineClassName="w-10 sm:w-14">
              <p
                className={`!m-0 whitespace-nowrap font-sans text-[clamp(1.15rem,5.5vw,1.55rem)] tracking-[0.12em] ${goldText}`}
              >
                8th of December
              </p>
            </GoldFlank>
          </div>
          {/* Desktop: one line */}
          <GoldFlank
            className="mt-0 hidden md:flex"
            lineClassName="w-16 md:w-20 lg:w-28"
          >
            <p className="!m-0 whitespace-nowrap font-sans text-[clamp(0.85rem,2.1vw,1.35rem)] uppercase tracking-[0.14em]">
              <span className="font-medium !text-white">
                Officially launching on the{" "}
              </span>
              <span className={goldText}>8th of December</span>
            </p>
          </GoldFlank>
        </header>

        {/* —— CENTER —— */}
        <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            onClick={onEnter}
            aria-label="Click the fingerprint to enter the site"
            className="group relative flex items-center justify-center transition duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7d764]"
          >
            <span
              className="pointer-events-none absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(255,140,0,0.5)_0%,transparent_68%)] blur-md"
              aria-hidden
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/launch/fingerprint-clear.png"
              alt=""
              width={320}
              height={460}
              className="relative h-[min(24svh,11rem)] w-auto max-w-[min(34vw,9rem)] object-contain drop-shadow-[0_0_30px_rgba(255,140,0,0.8)] sm:h-[min(26svh,13rem)] sm:max-w-[11rem] md:h-[min(28svh,14.5rem)] md:max-w-[12.5rem] lg:h-[min(30svh,15.5rem)]"
              draggable={false}
            />
          </button>

          <button
            type="button"
            onClick={onEnter}
            className="inline-flex max-w-[95%] shrink-0 items-center justify-center rounded-full border border-[#e0b84a] bg-black/20 px-4 py-2 text-[clamp(0.44rem,1.2vw,0.58rem)] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_0_16px_rgba(224,184,74,0.45)] backdrop-blur-[2px] transition hover:border-[#f7d764] hover:bg-[#d4af37]/15 sm:px-6 sm:py-2.5"
          >
            Click on the fingerprint, to enter →
          </button>
        </div>

        {/* —— BOTTOM —— */}
        <footer className="flex w-full shrink-0 flex-col items-center gap-2.5 text-center sm:gap-3 md:gap-3.5">
          <div className="w-full">
            {/* Mobile: two lines */}
            <p
              className={`!m-0 font-sans text-[clamp(0.72rem,3.6vw,0.95rem)] leading-[1.25] tracking-[0.14em] md:hidden ${goldText}`}
            >
              <span className="block">Experience the</span>
              <span className="block">Formula of Attraction</span>
            </p>
            {/* Desktop: one line */}
            <p
              className={`!m-0 hidden whitespace-nowrap font-sans text-[clamp(0.85rem,2.2vw,1.35rem)] leading-none tracking-[0.14em] md:block ${goldText}`}
            >
              Experience the Formula of Attraction
            </p>
            <GoldFlank className="mt-2 sm:mt-2.5" lineClassName="w-7 sm:w-12 md:w-16">
              <p className="!m-0 whitespace-nowrap text-[clamp(0.46rem,1.15vw,0.64rem)] font-normal uppercase tracking-[0.2em] !text-white">
                Turning spaces into destinations
              </p>
            </GoldFlank>
          </div>

          {/* Countdown — gold numbers, white labels, white colons */}
          <div
            className="flex items-center justify-center gap-1 sm:gap-2"
            role="timer"
            aria-live="polite"
            aria-label="Countdown to launch"
          >
            {units.map((unit, index) => (
              <div key={unit.label} className="flex items-center gap-1 sm:gap-2">
                <div className="flex w-[clamp(2.85rem,8.5vw,4rem)] flex-col items-center justify-center rounded-[4px] border border-[#e0b84a] bg-black/35 px-1 py-1.5 shadow-[0_0_12px_rgba(224,184,74,0.35)] sm:py-2">
                  <span
                    className={`font-sans text-[clamp(0.95rem,2.6vw,1.35rem)] tabular-nums leading-none tracking-[0.04em] ${goldText}`}
                  >
                    {unit.value}
                  </span>
                  <span className="mt-1 text-[clamp(0.36rem,0.85vw,0.48rem)] font-medium uppercase tracking-[0.14em] text-white/90">
                    {unit.label}
                  </span>
                </div>
                {index < units.length - 1 ? (
                  <span
                    className="pb-3 text-[clamp(0.8rem,2vw,1.05rem)] font-bold leading-none text-white sm:pb-3.5"
                    aria-hidden
                  >
                    :
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
