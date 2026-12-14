"use client";

import { useEffect, useState, type ReactNode } from "react";

type LaunchScreenProps = {
  onEnter: () => void;
};

const goldText =
  "!text-[#ffe28a] !font-black uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_4px_rgba(0,0,0,0.85),0_0_14px_rgba(0,0,0,0.55),0_0_22px_rgba(247,215,100,0.45)]";

const whiteTextSoft =
  "!text-white/95 uppercase [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_5px_rgba(0,0,0,0.75),0_0_12px_rgba(0,0,0,0.4)]";

function bindLaunchVideo(node: HTMLVideoElement | null) {
  if (!node) return;
  node.muted = true;
  node.defaultMuted = true;
  node.playsInline = true;
  void node.play().catch(() => undefined);
}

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
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    const update = () =>
      setIsLandscape(window.innerWidth > window.innerHeight);
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const unmute = () => {
      document
        .querySelectorAll<HTMLVideoElement>(".launch-intro video")
        .forEach((el) => {
          el.muted = false;
          el.volume = 1;
          void el.play().catch(() => undefined);
        });
    };
    window.addEventListener("pointerdown", unmute, { once: true });
    return () => {
      document.body.style.overflow = prevOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("pointerdown", unmute);
    };
  }, []);

  return (
    <div className="launch-intro fixed inset-0 z-[300] box-border h-[100dvh] w-full overflow-hidden bg-[#001018]">
      <video
        className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full min-h-full min-w-full object-cover object-bottom landscape:block"
        src="/videos/launch-landscape.mp4"
        poster="/videos/launch-landscape-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
        ref={bindLaunchVideo}
      />
      <video
        className="pointer-events-none absolute inset-0 z-0 block h-full w-full min-h-full min-w-full object-cover object-bottom landscape:hidden"
        src="/videos/launch-portrait.mp4"
        poster="/videos/launch-portrait-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
        ref={bindLaunchVideo}
      />

      <div
        className="launch-intro-stack relative z-10 mx-auto max-w-[90rem] px-4"
        data-orient={isLandscape ? "landscape" : "portrait"}
        style={{
          paddingLeft: "max(1rem, env(safe-area-inset-left))",
          paddingRight: "max(1rem, env(safe-area-inset-right))",
        }}
      >
        {/* A — logo with black shadow */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/launch/logo-with-shadow.png"
          alt="FOOTFALL GLOBAL"
          width={1024}
          height={489}
          className="launch-intro-logo"
          draggable={false}
        />

        {/* B — fingerprint (tap to enter) */}
        <button
          type="button"
          onClick={onEnter}
          aria-label="Click the fingerprint to enter the site"
          className="launch-intro-fp group relative flex min-h-11 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f7d764]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/launch/fingerprint-no-border.png"
            alt=""
            width={729}
            height={1024}
            className="launch-intro-fp-img"
            draggable={false}
          />
        </button>

        {/* C — enter button */}
        <button
          type="button"
          onClick={onEnter}
          className="launch-intro-enter inline-flex min-h-11 w-[min(270px,92%)] items-center justify-center rounded-full border border-[#f0c85a] bg-black/45 px-5 py-2 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_18px_rgba(224,184,74,0.5),inset_0_0_12px_rgba(0,0,0,0.25)] backdrop-blur-[4px] transition hover:border-[#f7d764] hover:bg-black/55 landscape:h-10 landscape:w-[min(390px,92%)] landscape:min-h-10 landscape:py-0 landscape:text-[0.68rem] [text-shadow:0_1px_2px_rgba(0,0,0,0.9),0_0_8px_rgba(0,0,0,0.55)]"
        >
          Click on the fingerprint to enter →
        </button>

        {/* D — headline */}
        <h1 className={`launch-intro-headline ${goldText}`}>
          <span className="block font-sans text-[1.19rem] leading-[1.2] tracking-[0.14em] landscape:hidden">
            <span className="block">Experience the</span>
            <span className="block">Formula of Attraction</span>
          </span>
          <span className="hidden whitespace-nowrap font-sans text-[clamp(0.95rem,2.15vw,1.45rem)] leading-none tracking-[0.16em] landscape:block">
            Experience the Formula of Attraction
          </span>
        </h1>

        {/* E — tagline */}
        <GoldFlank
          className="launch-intro-tagline"
          lineClassName="w-7 sm:w-12 md:w-16"
        >
          <p
            className={`!m-0 whitespace-nowrap text-[clamp(0.52rem,1.25vw,0.72rem)] tracking-[0.2em] ${whiteTextSoft}`}
          >
            Turning spaces into destinations
          </p>
        </GoldFlank>

        {/* F — WE ARE LIVE */}
        <p
          className={`launch-intro-live !m-0 font-sans text-[1.25rem] font-black tracking-[0.28em] landscape:text-[clamp(1.05rem,2.2vw,1.45rem)] landscape:tracking-[0.32em] ${goldText}`}
        >
          We are live
        </p>
      </div>
    </div>
  );
}
