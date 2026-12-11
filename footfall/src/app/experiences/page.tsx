import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Attractions | FOOTFALL GLOBAL",
  description:
    "Signature attractions and entertainment from FOOTFALL GLOBAL — iconic, interactive experiences that draw crowds, create buzz and leave lasting memories.",
};

function GoldTrail({
  id,
  flip = false,
  className = "",
}: {
  id: string;
  flip?: boolean;
  className?: string;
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
          <stop offset="0.5" stopColor="#fff6cf" stopOpacity="1" />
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
        strokeWidth="2.2"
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

const signatures = [
  {
    title: "The Big Claw®",
    copy: "Giant claw machine",
    image: "/images/attractions/claw.jpg",
    icon: "claw",
  },
  {
    title: "Custom Plush Toys",
    copy: "Branded, bespoke collectibles",
    image: "/images/attractions/plush.jpg",
    icon: "teddy",
  },
  {
    title: "Custom Mascots",
    copy: "Brand characters that engage & entertain",
    image: "/images/attractions/mascots.jpg",
    icon: "mascot",
  },
  {
    title: "Digital Walkers™",
    copy: "High-impact, mobile brand engagement",
    image: "/images/attractions/walkers.jpg",
    icon: "walker",
  },
] as const;

const offerings = [
  {
    title: "Brand Activations",
    copy: "High-impact, crowd-pulling experiences that bring brands to life.",
    image: "/images/attractions/claw.jpg",
    icon: "claw",
  },
  {
    title: "Experiential Marketing",
    copy: "Immersive, interactive and memorable brand experiences that drive engagement.",
    image: "/images/attractions/experiential.jpg",
    icon: "vr",
  },
  {
    title: "Exhibitions",
    copy: "Creative stand design, experience zones and visitor engagement solutions.",
    image: "/images/attractions/exhibitions.jpg",
    icon: "booth",
  },
  {
    title: "Festivals",
    copy: "Large-scale, multi-experience events that entertain, unite communities and drive footfall.",
    image: "/images/attractions/festivals.jpg",
    icon: "fireworks",
  },
  {
    title: "Destination Experiences",
    copy: "Transforming spaces into vibrant, long-term destinations that people visit, enjoy and return to.",
    image: "/images/attractions/destination.jpg",
    icon: "pin",
  },
] as const;

const pipeline = [
  { title: "Concept", icon: "bulb" },
  { title: "Design", icon: "gear" },
  { title: "Deliver", icon: "people" },
  { title: "Attract", icon: "chart" },
  { title: "Create Value", icon: "diamond" },
] as const;

function SigIcon({ icon }: { icon: (typeof signatures)[number]["icon"] }) {
  const className = "h-8 w-8";
  switch (icon) {
    case "claw":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M10 8h12v4H10V8Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 12v8l4 4 4-4v-8" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case "teddy":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="22" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="16.5" r="6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "mascot":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="16" cy="12" r="5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 26c1.5-5 4-7.5 8-7.5S22.5 21 24 26" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "walker":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="16" cy="7" r="2.4" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 28l4-8 2 4 3-8 4 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

function OfferIcon({ icon }: { icon: (typeof offerings)[number]["icon"] }) {
  const className = "h-7 w-7";
  switch (icon) {
    case "claw":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M12 12v8l4 4 4-4v-8M10 8h12v4H10V8Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "vr":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <rect x="5" y="11" width="22" height="11" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M13 16h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "booth":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M6 14h20v12H6V14Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 8h12l4 6H6l4-6Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "fireworks":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M16 6v4M16 22v4M6 16h4M22 16h4M9 9l3 3M20 20l3 3M23 9l-3 3M12 20l-3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M16 27s7.2-7 7.2-12.4A7.2 7.2 0 0 0 8.8 14.6C8.8 20 16 27 16 27Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="14.6" r="2.3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}

function PipeIcon({ icon }: { icon: (typeof pipeline)[number]["icon"] }) {
  const className = "h-6 w-6";
  switch (icon) {
    case "bulb":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 4a5 5 0 0 0-3 9v2h6v-2a5 5 0 0 0-3-9Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 18h4M10.5 20h3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "gear":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M12 4.5v2M12 17.5v2M4.5 12h2M17.5 12h2M6.6 6.6l1.4 1.4M16 16l1.4 1.4M17.4 6.6 16 8M8 16l-1.4 1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "people":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <circle cx="9" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="16" cy="9" r="1.8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4.8 18c.7-3 2.4-4.5 4.2-4.5s3.5 1.5 4.2 4.5M13.5 18c.4-2 1.5-3.2 3-3.2 1.4 0 2.5 1 3 3.2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 18h16M6 14l4-5 3 2.5L18 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "diamond":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M12 4 4.8 10.2 12 20.5l7.2-10.3L12 4Z" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}

function SkewFrame({
  src,
  alt,
  angle = -11,
  aspect = "aspect-[16/11]",
  sizes,
}: {
  src: string;
  alt: string;
  angle?: number;
  aspect?: string;
  sizes: string;
}) {
  return (
    <div
      className="overflow-hidden rounded-[0.7rem] border-[1.6px] border-[#e6b92e] shadow-[0_0_22px_rgba(230,185,46,0.32)] max-lg:!transform-none"
      style={{ transform: `skewX(${angle}deg)` }}
    >
      <div
        className={`relative ${aspect} max-lg:!transform-none`}
        style={{ transform: `skewX(${-angle}deg) scale(1.18)` }}
      >
        <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
      </div>
    </div>
  );
}

export default function ExperiencesPage() {
  return (
    <div className="overflow-x-hidden bg-[#020a1c] pt-[5.5rem] sm:pt-[5.75rem] lg:pt-[6rem]">
      <section className="relative">
        <div className="absolute inset-0 hidden overflow-hidden lg:block">
          <Image
            src="/images/contact/plaza.jpg"
            alt=""
            fill
            priority
            className="object-cover object-center opacity-40"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,10,28,0.7)_0%,rgba(2,10,28,0.78)_100%)]"
            aria-hidden
          />
        </div>
        <GoldTrail id="attr-top" className="top-0" />

        <div className="relative z-[1] mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
          <header className="px-2 text-center">
            <h1 className="font-display text-[clamp(1.15rem,2.7vw,2.25rem)] font-semibold uppercase tracking-[0.05em]">
              <span className="bg-gradient-to-b from-[#fff3b0] via-[#f2cc4d] to-[#c9971f] bg-clip-text text-transparent">
                Signature Attractions &amp; Entertainment
              </span>
            </h1>
            <p className="mx-auto mt-3 max-w-3xl text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/85 sm:text-[0.76rem]">
              Iconic, interactive experiences that draw crowds, create buzz and
              leave lasting memories.
            </p>
          </header>

          <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:flex lg:items-start lg:gap-0 lg:px-10">
            {signatures.map((item, index) => (
              <li
                key={item.title}
                id={
                  item.title.startsWith("The Big Claw")
                    ? "giant-claw"
                    : item.title.startsWith("Digital")
                      ? "walking-led"
                      : item.title.startsWith("Custom Plush")
                        ? "gift-tree"
                        : undefined
                }
                className={`min-w-0 text-center lg:flex-1 ${index > 0 ? "lg:-ml-6" : ""}`}
                style={{ zIndex: index + 1 }}
              >
                <SkewFrame
                  src={item.image}
                  alt={item.title}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="mx-auto mt-4 flex h-11 w-11 items-center justify-center text-[#f2cc4d]">
                  <SigIcon icon={item.icon} />
                </span>
                <h2 className="mt-2 w-full px-2 text-[0.7rem] font-bold uppercase leading-snug tracking-[0.08em] sm:text-[0.76rem]">
                  <span className="text-white">{item.title}</span>
                </h2>
                <p className="mt-1 w-full px-3 text-[0.65rem] uppercase leading-snug tracking-[0.05em] text-white/75 sm:text-[0.7rem]">
                  {item.copy}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <GoldTrail id="attr-mid" flip className="bottom-0" />
      </section>

      <div className="relative overflow-hidden bg-[#020a1c] py-10 sm:py-12">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.38),transparent_68%)]"
          aria-hidden
        />
        <GoldTrail id="attr-floor" className="top-2" />
        <div className="relative mx-auto flex max-w-3xl justify-center px-4 pt-4">
          <Link
            href="/case-studies/adihex-2026"
            className="text-center text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-white transition hover:text-[#f2cc4d] sm:text-[0.88rem]"
          >
            Proof of concept at ADIHEX
          </Link>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="relative aspect-[16/10] w-full lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/attractions/what-we-do.jpg"
            alt="FOOTFALL destination experience"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
          <div
            className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[linear-gradient(90deg,rgba(2,10,28,0.88)_0%,rgba(2,10,28,0.55)_42%,rgba(2,10,28,0.22)_100%)]"
            aria-hidden
          />
          <div
            className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[linear-gradient(180deg,rgba(2,10,28,0.35)_0%,transparent_30%,rgba(2,10,28,0.72)_100%)]"
            aria-hidden
          />
        </div>
        <GoldTrail id="attr-wwd-t" className="top-0" />

        <div className="relative z-[1] mx-auto max-w-[1440px] px-4 pb-10 pt-10 sm:px-8 sm:pt-12 lg:px-12">
          <div className="max-w-xl">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/85">
              What we do
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.45rem,3.4vw,2.55rem)] font-semibold uppercase leading-[1.08] tracking-[0.04em]">
              <span className="block text-white">We design, create</span>
              <span className="block text-white">and deliver</span>
              <span className="block bg-gradient-to-b from-[#fff3b0] via-[#f2cc4d] to-[#c9971f] bg-clip-text text-transparent">
                experiences that attract,
              </span>
              <span className="block bg-gradient-to-b from-[#fff3b0] via-[#f2cc4d] to-[#c9971f] bg-clip-text text-transparent">
                engage and create value.
              </span>
            </h2>
          </div>

          <ul className="mt-10 grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:gap-0 lg:px-8">
            {offerings.map((item, index) => (
              <li
                key={item.title}
                className={`min-w-0 w-full lg:flex-1 ${index > 0 ? "lg:-ml-5" : ""}`}
                style={{ zIndex: index + 1 }}
              >
                <article>
                  <SkewFrame
                    src={item.image}
                    alt={item.title}
                    angle={-12}
                    aspect="aspect-[5/4]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                  <div className="w-full px-2 pb-2 pt-3 text-center lg:px-3">
                    <span className="mx-auto flex h-9 w-9 items-center justify-center text-[#f2cc4d]">
                      <OfferIcon icon={item.icon} />
                    </span>
                    <h3 className="mt-2 w-full text-[0.65rem] font-bold uppercase leading-snug tracking-[0.06em] sm:text-[0.7rem]">
                      <span className="text-white">{item.title}</span>
                    </h3>
                    <p className="mt-1.5 w-full text-[0.62rem] leading-snug text-white/80 sm:text-[0.68rem]">
                      {item.copy}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[#e6b92e]/20 bg-[#020a1c] px-4 py-8 sm:px-8 sm:py-10 lg:px-12">
        <GoldTrail id="attr-pipe" className="top-0" />
        <p className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-white sm:text-[0.8rem]">
          From concept to destination
        </p>
        <ol className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-y-4">
          {pipeline.map((step, index) => (
            <li key={step.title} className="flex items-center">
              <div className="flex min-w-[6.5rem] flex-col items-center text-center text-[#f2cc4d]">
                <PipeIcon icon={step.icon} />
                <span className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white">
                  {step.title}
                </span>
              </div>
              {index < pipeline.length - 1 ? (
                <span
                  className="mx-1 text-[0.9rem] tracking-[0.2em] text-[#f2cc4d] sm:mx-2"
                  aria-hidden
                >
                  ››
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
