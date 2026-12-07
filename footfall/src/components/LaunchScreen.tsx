"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getCountdown, pad2, type CountdownParts } from "@/lib/launch";

type LaunchScreenProps = {
  onEnter: () => void;
};

/**
 * Readable on the bright underwater video:
 * dark halo for contrast + soft gold/white bloom for prominence.
 */
const goldText =
  "!text-[#ffe28a] !font-black uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_4px_rgba(0,0,0,0.85),0_0_14px_rgba(0,0,0,0.55),0_0_22px_rgba(247,215,100,0.45)]";

const whiteText =
  "!text-white !font-semibold uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_6px_rgba(0,0,0,0.8),0_0_14px_rgba(0,0,0,0.45)]";

const whiteTextSoft =
  "!text-white/95 uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_5px_rgba(0,0,0,0.75),0_0_12px_rgba(0,0,0,0.4)]";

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
        loop
        playsInline
        preload="auto"
        aria-hidden
        ref={(node) => {
          if (!node) return;
          node.muted = false;
          node.volume = 1;
          void node.play().catch(() => {
            // Unmuted autoplay often blocked until a gesture — start muted, unmute on tap
            node.muted = true;
            void node.play().catch(() => undefined);
            const unmute = () => {
              node.muted = false;
              node.volume = 1;
              void node.play().catch(() => undefined);
            };
            window.addEventListener("pointerdown", unmute, { once: true });
          });
        }}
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
        {/* —— TOP —— crest above, FOOTFALL GLOBAL on one line below */}
        <header className="mt-[4.5vh] flex shrink-0 flex-col items-center text-center sm:mt-[3vh] md:mt-[2vh]">
          <div
            className="mt-[7vh] flex flex-col items-center md:mt-0"
            role="img"
            aria-label="FOOTFALL GLOBAL"
          >
            <span className="relative flex items-center justify-center">
              <span
                className="pointer-events-none absolute inset-[-28%] rounded-full bg-[radial-gradient(circle,rgba(247,215,100,0.55)_0%,rgba(0,0,0,0.35)_42%,transparent_72%)] blur-md"
                aria-hidden
              />
              <span
                className="logo-crest relative h-[7.5rem] w-[7.5rem] sm:h-[8.5rem] sm:w-[8.5rem] md:h-[9.5rem] md:w-[9.5rem]"
                style={{
                  filter:
                    "drop-shadow(0 2px 6px rgba(0,0,0,0.95)) drop-shadow(0 0 18px rgba(247,215,100,0.85)) drop-shadow(0 0 36px rgba(230,185,46,0.55))",
                }}
              >
                <span className="logo-crest-mark" aria-hidden />
              </span>
            </span>
            <p
              className={`!m-0 mt-5 whitespace-nowrap font-sans text-[clamp(0.85rem,2.2vw,1.35rem)] leading-none tracking-[0.14em] sm:mt-6 md:mt-7 ${goldText}`}
            >
              FOOTFALL GLOBAL
            </p>
          </div>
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
            className="inline-flex max-w-[95%] shrink-0 items-center justify-center rounded-full border border-[#f0c85a] bg-black/45 px-5 py-2.5 text-[clamp(0.52rem,1.35vw,0.68rem)] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_18px_rgba(224,184,74,0.5),inset_0_0_12px_rgba(0,0,0,0.25)] backdrop-blur-[4px] transition hover:border-[#f7d764] hover:bg-black/55 sm:px-7 sm:py-3 [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_8px_rgba(0,0,0,0.55)]"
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
              <p
                className={`!m-0 whitespace-nowrap text-[clamp(0.52rem,1.25vw,0.72rem)] tracking-[0.2em] ${whiteTextSoft}`}
              >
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
                <div className="flex w-[clamp(2.85rem,8.5vw,4rem)] flex-col items-center justify-center rounded-[4px] border border-[#f0c85a] bg-black/55 px-1 py-1.5 shadow-[0_0_14px_rgba(224,184,74,0.4),0_4px_12px_rgba(0,0,0,0.35)] backdrop-blur-[2px] sm:py-2">
                  <span
                    className={`font-sans text-[clamp(0.95rem,2.6vw,1.35rem)] tabular-nums leading-none tracking-[0.04em] ${goldText}`}
                  >
                    {unit.value}
                  </span>
                  <span
                    className={`mt-1 text-[clamp(0.4rem,0.9vw,0.52rem)] font-semibold tracking-[0.14em] ${whiteTextSoft}`}
                  >
                    {unit.label}
                  </span>
                </div>
                {index < units.length - 1 ? (
                  <span
                    className={`pb-3 text-[clamp(0.8rem,2vw,1.05rem)] font-bold leading-none sm:pb-3.5 ${whiteText}`}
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
