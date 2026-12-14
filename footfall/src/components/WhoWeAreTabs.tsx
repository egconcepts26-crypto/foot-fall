"use client";

import Image from "next/image";
import type { ReactNode } from "react";

function GoldTrail({
  id,
  className = "",
  flip = false,
}: {
  id: string;
  className?: string;
  flip?: boolean;
}) {
  const grad = `${id}-g`;
  const blur = `${id}-b`;
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 h-14 w-full sm:h-16 ${className}`}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2cc4d" stopOpacity="0" />
          <stop offset="0.12" stopColor="#e6b92e" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#fff6cf" stopOpacity="1" />
          <stop offset="0.88" stopColor="#e6b92e" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f2cc4d" stopOpacity="0" />
        </linearGradient>
        <filter id={blur} x="-8%" y="-80%" width="116%" height="260%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <path
        d={
          flip
            ? "M40 28 C 360 88, 1080 88, 1400 28"
            : "M40 72 C 360 12, 1080 12, 1400 72"
        }
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="2.25"
        filter={`url(#${blur})`}
      />
      <path
        d={
          flip
            ? "M40 28 C 360 88, 1080 88, 1400 28"
            : "M40 72 C 360 12, 1080 12, 1400 72"
        }
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="1"
      />
    </svg>
  );
}

function GoldAccent({ children }: { children: ReactNode }) {
  return (
    <span className="font-semibold italic text-[#f7d764] drop-shadow-[0_0_14px_rgba(247,215,100,0.28)]">
      {children}
    </span>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white sm:text-[0.7rem]">
        {children}
      </p>
      <span
        className="h-px w-12 bg-gradient-to-r from-[#f2cc4d] to-transparent sm:w-16"
        aria-hidden
      />
    </div>
  );
}

function SceneFrame({
  children,
  className = "",
  trailId,
}: {
  children: ReactNode;
  className?: string;
  trailId: string;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-[#020a1c] ${className}`}
    >
      {children}
      <GoldTrail id={`${trailId}-t`} className="top-0" />
      <GoldTrail id={`${trailId}-b`} className="bottom-0" flip />
    </div>
  );
}

function IconMagnet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M14 10h8v14a6 6 0 1 0 12 0V10h8v14c0 7.7-6.3 14-14 14S14 31.7 14 24V10Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M14 10h8v6h-8M26 10h8v6h-8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M33 8l3-3M36 12l4-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function IconPeople({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="24" cy="16" r="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="14" cy="18" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="34" cy="18" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 36c1.2-6 4.6-9 10-9s8.8 3 10 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function IconLink({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M20 28.5l8-8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17 31a6.5 6.5 0 0 1 0-9.2l3.2-3.2a6.5 6.5 0 0 1 9.2 0M31 17a6.5 6.5 0 0 1 0 9.2l-3.2 3.2a6.5 6.5 0 0 1-9.2 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconChart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path d="M10 36h28" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M14 30l7-8 6 5 9-13"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M32 14h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconClaw({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path d="M24 8v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path
        d="M24 18c-4 6-9 9-12 16M24 18c4 6 9 9 12 16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M16 28c2.5 2 5.2 3 8 3s5.5-1 8-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IconWalker({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <circle cx="26" cy="11" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M18 42l6-12 5 6 6 8M24 30l-7-8 8-6 7 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconHeadset({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden>
      <path
        d="M10 26v-4c0-8 6.3-14 14-14s14 6 14 14v4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="7" y="24" width="8" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="33" y="24" width="8" height="12" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

const formulaSteps = [
  {
    title: "Attract",
    sub: "Create curiosity.",
    copy: "Draw people towards an experience.",
    Icon: IconMagnet,
  },
  {
    title: "Engage",
    sub: "Encourage participation.",
    copy: "Give people a reason to stay.",
    Icon: IconPeople,
  },
  {
    title: "Connect",
    sub: "Build emotional connections.",
    copy: "Bring brands and audiences together.",
    Icon: IconLink,
  },
  {
    title: "Transform",
    sub: "Turn spaces into destinations.",
    copy: "Create lasting commercial and social value.",
    Icon: IconChart,
  },
] as const;

const missionCards = [
  {
    title: "The Big Claw",
    subtitle: "Flagship Attraction",
    image: "/images/about/mission-claw.jpg",
    alt: "Visitors gathered at The Big Claw attraction",
    Icon: IconClaw,
  },
  {
    title: "Digital Walkers",
    subtitle: "Mobile Brand Engagement",
    image: "/images/about/mission-walker.jpg",
    alt: "Digital walker LED backpack in a night crowd",
    Icon: IconWalker,
  },
] as const;

function WhoPanel() {
  return (
    <SceneFrame
      trailId="who"
      className="lg:h-[calc(100svh-7rem)] lg:max-h-[46rem]"
    >
      <div className="absolute inset-0 bg-[#020a1c]" aria-hidden />
      <div className="relative aspect-[16/10] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[76%]">
        <Image
          src="/images/about/who-scene-claw-v2.jpg"
          alt="Family at a FOOTFALL Big Claw activation with Dubai skyline beyond"
          fill
          priority
          className="h-full w-full object-cover object-top lg:object-right-top"
          sizes="(max-width: 1024px) 100vw, 76vw"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block lg:bg-[linear-gradient(90deg,#020a1c_0%,#020a1c_24%,rgba(2,10,28,0.88)_36%,rgba(2,10,28,0.45)_48%,transparent_64%)]"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto flex w-full max-w-[1440px] items-center px-4 py-8 sm:px-8 sm:py-10 lg:h-full lg:px-12 lg:py-8">
        <div className="max-w-[32rem] lg:max-w-[34rem]">
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="mt-3 font-display text-[clamp(1.4rem,3.4vw,2.45rem)] font-semibold uppercase leading-[1.05] tracking-[0.04em] text-white sm:mt-4">
            We don&apos;t just
            <span className="block">create events.</span>
          </h2>
          <p className="mt-2 font-display text-[clamp(1.25rem,3vw,2.1rem)] font-semibold italic uppercase leading-[1.08] tracking-[0.03em]">
            <GoldAccent>We create reasons to be there.</GoldAccent>
          </p>
          <div className="mt-4 space-y-3 text-[0.82rem] leading-[1.6] text-white/92 sm:mt-5 sm:text-[0.9rem]">
            <p>
              Footfall Global is an experiential company specialising in
              audience attraction, immersive experiences, brand activations and
              destination transformation.
            </p>
            <p>
              We bring together creativity, technology, entertainment and human
              psychology to transform ordinary spaces into extraordinary
              experiences.
            </p>
            <p>
              From shopping malls and exhibitions to festivals and public
              destinations, we develop concepts designed to attract audiences,
              encourage engagement and create lasting impressions.
            </p>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function VisionPanel() {
  return (
    <SceneFrame
      trailId="vision"
      className="lg:h-[calc(100svh-7rem)] lg:max-h-[46rem]"
    >
      <div className="absolute inset-0 bg-[#020a1c]" aria-hidden />
      <div className="relative aspect-[16/10] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[76%]">
        <Image
          src="/images/about/vision-scene.jpg"
          alt="Dusk waterfront destination in Dubai with geodesic dome and skyline"
          fill
          className="h-full w-full object-cover object-top lg:object-right-top"
          sizes="(max-width: 1024px) 100vw, 76vw"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block lg:bg-[linear-gradient(90deg,#020a1c_0%,#020a1c_24%,rgba(2,10,28,0.88)_36%,rgba(2,10,28,0.45)_48%,transparent_64%)]"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto flex w-full max-w-[1440px] items-center px-4 py-8 sm:px-8 sm:py-10 lg:h-full lg:px-12 lg:py-8">
        <div className="max-w-[32rem]">
          <Eyebrow>Our Vision</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.4rem,3.4vw,2.5rem)] font-semibold uppercase leading-[1.06] tracking-[0.04em] text-white">
            Redefining the way
            <span className="block">the world experiences</span>
            <span className="mt-1 block text-[clamp(1.7rem,4.2vw,3.1rem)]">
              <GoldAccent>spaces.</GoldAccent>
            </span>
          </h2>
          <div className="relative mt-6 max-w-md space-y-4 text-[0.86rem] leading-[1.7] text-white/90 sm:border-l sm:border-ff-gold/45 sm:pl-5 sm:text-[0.92rem]">
            <p>
              To become a globally recognised leader in experiential innovation,
              transforming spaces into vibrant destinations where people, brands
              and communities come together.
            </p>
            <p>
              We envision a future where destinations are defined not only by
              their architecture, but by the experiences they offer.
            </p>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function MissionPanel() {
  return (
    <SceneFrame trailId="mission" className="w-full">
      <div className="absolute inset-0 bg-[#020a1c]" aria-hidden />
      <div className="relative z-[1] mx-auto grid w-full max-w-[1440px] gap-8 px-4 py-12 sm:px-8 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.35fr)] lg:items-center lg:gap-10 lg:px-12 lg:py-16">
        <div className="max-w-md">
          <Eyebrow>Our Mission</Eyebrow>
          <h2 className="mt-4 font-display text-[clamp(1.4rem,3.2vw,2.35rem)] font-semibold uppercase leading-[1.06] tracking-[0.04em] text-white">
            Creating
            <span className="block">experiences.</span>
            <span className="mt-1 block text-[clamp(1.55rem,3.6vw,2.6rem)]">
              <GoldAccent>Generating impact.</GoldAccent>
            </span>
          </h2>
          <div className="mt-5 space-y-4 text-[0.86rem] leading-[1.7] text-white/90 sm:border-l sm:border-ff-gold/50 sm:pl-5 sm:text-[0.92rem]">
            <p>
              Our mission is to design and deliver innovative experiences that
              attract audiences, strengthen brand connections and unlock the
              potential of physical spaces.
            </p>
            <p>
              Through proprietary attractions, experiential technology and
              creative storytelling, we aim to create measurable value for our
              clients, partners and audiences.
            </p>
          </div>
        </div>

        <div className="min-w-0">
          {/* Mobile: stacked cards */}
          <div className="grid grid-cols-1 gap-4 sm:hidden">
            {missionCards.map((card) => (
              <figure
                key={`${card.title}-mobile`}
                className="flex flex-col overflow-hidden rounded-[0.35rem] border border-ff-gold/40 bg-[#04122b]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#020a1c]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    className="h-full w-full object-cover object-center"
                    sizes="100vw"
                  />
                </div>
                <figcaption className="flex flex-col items-center gap-2 border-t border-ff-gold/25 px-3.5 py-3 text-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center text-ff-gold">
                    <card.Icon className="h-7 w-7" />
                  </span>
                  <div className="w-full">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white">
                      {card.title}
                    </p>
                    <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.14em] text-white/75">
                      {card.subtitle}
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Tablet & desktop: 3 slanted panels with gold dividers + icon bar underneath */}
          <div className="hidden sm:block">
            <div className="grid grid-cols-2 gap-0 overflow-hidden px-4">
              {missionCards.map((card, index) => (
                <div
                  key={card.title}
                  className={`relative h-[19rem] -skew-x-[10deg] overflow-hidden bg-[#020a1c] lg:h-[22rem] ${
                    index > 0 ? "border-l-2 border-ff-gold/80" : "border-l-2 border-ff-gold/80"
                  }`}
                >
                  <div className="relative h-full w-full skew-x-[10deg] scale-[1.18]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="h-full w-full object-cover object-top"
                      sizes="30vw"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-ff-gold/25 pt-4">
              {missionCards.map((card) => (
                <div
                  key={`${card.title}-meta`}
                  className="flex items-center justify-center gap-2.5 text-left"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center text-ff-gold">
                    <card.Icon className="h-7 w-7" />
                  </span>
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-white lg:text-[0.74rem]">
                      {card.title}
                    </p>
                    <p className="mt-0.5 text-[0.54rem] uppercase tracking-[0.14em] text-white/75">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function FormulaPanel() {
  return (
    <SceneFrame trailId="formula" className="w-full lg:min-h-[30rem]">
      <div className="relative aspect-[16/10] w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/about/formula-scene.jpg"
          alt="Night plaza with geodesic dome and Dubai skyline"
          fill
          className="h-full w-full object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_at_center,rgba(2,10,28,0.7)_0%,rgba(2,10,28,0.45)_40%,transparent_72%)] lg:block"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 py-10 text-center sm:px-8 sm:py-12 lg:px-12 lg:py-16">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-white/90 sm:text-[0.7rem]">
          Our Philosophy
        </p>
        <h2 className="mt-2 font-display text-[clamp(1.45rem,4vw,2.85rem)] font-semibold uppercase tracking-[0.08em] text-white">
          The Formula of{" "}
          <GoldAccent>Attraction</GoldAccent>
        </h2>

        <ol className="mt-7 grid w-full max-w-5xl grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-8 lg:mt-12 lg:grid-cols-4 lg:gap-4">
          {formulaSteps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-row items-center gap-3.5 rounded-xl border border-ff-gold/30 bg-[#04122b]/75 p-3.5 text-left shadow-[0_8px_24px_rgba(0,0,0,0.35)] sm:flex-col sm:items-center sm:gap-0 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:px-2 sm:text-center sm:shadow-none"
            >
              {index < formulaSteps.length - 1 ? (
                <span
                  className="absolute -right-2 top-8 hidden text-lg tracking-[0.2em] text-ff-gold/80 lg:block"
                  aria-hidden
                >
                  ››
                </span>
              ) : null}
              <div className="flex w-[6.75rem] shrink-0 flex-col items-center sm:w-auto">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-ff-gold/85 bg-[#020a1c]/85 text-ff-gold shadow-[0_0_20px_rgba(230,185,46,0.3)] sm:h-[4.6rem] sm:w-[4.6rem] sm:border-ff-gold sm:bg-[#020a1c]/70 sm:shadow-[0_0_24px_rgba(230,185,46,0.35)]">
                  <step.Icon className="h-5 w-5 sm:h-8 sm:w-8" />
                </span>
                <span className="mt-2 inline-flex w-full justify-center rounded-full border border-ff-gold/75 bg-[#020a1c]/90 px-2 py-1 text-[0.56rem] font-bold uppercase tracking-[0.16em] text-ff-gold sm:mt-4 sm:w-auto sm:border-ff-gold sm:bg-[#020a1c]/85 sm:px-5 sm:py-1.5 sm:text-[0.68rem] sm:tracking-[0.18em]">
                  {step.title}
                </span>
              </div>
              <div className="min-w-0 flex-1 border-l border-ff-gold/20 pl-3.5 sm:flex-none sm:border-0 sm:pl-0">
                <h3 className="text-[0.82rem] font-semibold leading-snug tracking-[0.06em] text-white sm:mt-3 sm:text-[0.95rem] sm:tracking-normal">
                  {step.sub}
                </h3>
                <p className="mt-1 text-[0.76rem] leading-relaxed text-white/85 sm:mt-1.5 sm:max-w-[14rem] sm:text-[0.82rem] sm:text-white/80">
                  {step.copy}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 sm:mt-12">
          <p className="font-display text-[clamp(0.95rem,2.2vw,1.35rem)] font-semibold uppercase tracking-[0.12em] text-white">
            A space is a location.
          </p>
          <p className="mt-1 font-display text-[clamp(1.05rem,2.6vw,1.7rem)] font-semibold uppercase tracking-[0.08em]">
            <GoldAccent>A destination is a reason to go.</GoldAccent>
          </p>
        </div>
      </div>
    </SceneFrame>
  );
}

export function WhoWeAreTabs() {
  return (
    <section className="relative w-full overflow-hidden bg-[#020a1c] pb-12 pt-[4.75rem] sm:pb-14 sm:pt-[5.25rem] lg:pt-[5.5rem] lg:pb-16">
      <div className="relative flex w-full flex-col gap-8 sm:gap-10 lg:gap-12">
        <WhoPanel />
        <VisionPanel />
        <MissionPanel />
        <FormulaPanel />
      </div>
    </section>
  );
}
