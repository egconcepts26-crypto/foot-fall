import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Partner With Us | FOOTFALL GLOBAL",
  description:
    "Let’s create the next destination together. Partner with FOOTFALL GLOBAL on landmark experiences, venues and brand collaborations.",
};

const pillars = [
  {
    title: "Strategic Partnerships",
    copy: "Collaborate on landmark experiences and long-term initiatives.",
    icon: "handshake",
  },
  {
    title: "Commercial Opportunities",
    copy: "Drive footfall, revenue and brand visibility.",
    icon: "chart",
  },
  {
    title: "Brand Collaborations",
    copy: "Bring your brand to life through immersive and memorable experiences.",
    icon: "target",
  },
  {
    title: "Venue Activation",
    copy: "Transform your space into a vibrant, high-attraction destination.",
    icon: "pin",
  },
  {
    title: "Co-Creation & Development",
    copy: "Work with our team to design and deliver bespoke concepts.",
    icon: "bulb",
  },
] as const;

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
      className={`pointer-events-none absolute inset-x-0 h-16 w-full sm:h-[4.5rem] ${className}`}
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
          <feGaussianBlur stdDeviation="3.2" />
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

function PillarIcon({ icon }: { icon: (typeof pillars)[number]["icon"] }) {
  const className = "h-9 w-9";
  switch (icon) {
    case "handshake":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M8 14.2 12.2 10l2.8 2.6 1.2-1.1 4.2 4.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.4 15.6 24 12.2M12.2 10 9.6 7.4M20.2 10.2 22.8 7.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M14.8 12.8c1.1 1.2 2.4 1.8 4 1.6"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M10.2 16.8c.8.9 1.8 1.5 3 1.6M19.4 17.2c.9.3 1.8.3 2.7 0"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path d="M6 24.5h20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M8.5 20 14 12.5l4.6 3.6L24.5 8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M21.2 8h3.3v3.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <circle cx="16" cy="16" r="8.2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="16" cy="16" r="3.6" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M16 4.8v3.1M16 24.1v3.1M4.8 16h3.1M24.1 16h3.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "pin":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M16 27.2s7.6-7.4 7.6-13A7.6 7.6 0 0 0 8.4 14.2c0 5.6 7.6 13 7.6 13Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="16" cy="14.2" r="2.5" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "bulb":
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden>
          <path
            d="M16 5.6a7.2 7.2 0 0 0-4.1 13.1V22h8.2v-3.3A7.2 7.2 0 0 0 16 5.6Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M13.4 24.6h5.2M14.5 27h3"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function PartnerPage() {
  return (
    <section className="relative bg-[#020a1c] pt-[5.5rem] sm:pt-[5.75rem] lg:pt-[6rem]">
      <div className="relative lg:min-h-[calc(100svh-5.5rem)]">
        <div className="relative aspect-[16/10] w-full lg:absolute lg:inset-0 lg:aspect-auto">
          <Image
            src="/images/partner/handshake.jpg"
            alt="Partners shaking hands at a FOOTFALL destination"
            fill
            priority
            className="object-cover object-[center_18%]"
            sizes="100vw"
          />
          <div
            className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[linear-gradient(90deg,rgba(2,10,28,0.78)_0%,rgba(2,10,28,0.42)_30%,rgba(2,10,28,0.08)_58%,rgba(2,10,28,0.18)_100%)]"
            aria-hidden
          />
          <div
            className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[linear-gradient(180deg,rgba(2,10,28,0.4)_0%,transparent_20%,transparent_58%,rgba(2,10,28,0.5)_86%,rgba(2,10,28,0.7)_100%)]"
            aria-hidden
          />
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden"
          aria-hidden
        >
          <div className="absolute left-[-10%] top-[-70%] h-40 w-[48%] rotate-[-10deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.5),transparent_68%)] blur-2xl" />
          <div className="absolute right-[-10%] top-[-70%] h-40 w-[48%] rotate-[10deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.5),transparent_68%)] blur-2xl" />
        </div>
        <GoldTrail id="partner-trail-top" className="top-0" />

        <div className="relative z-[1] mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-[1440px] flex-col px-4 pb-10 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pb-12 lg:pt-12">
          <div className="max-w-[34rem]">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-white sm:text-[0.74rem]">
              Partner with us
            </p>
            <h1 className="mt-3 font-display text-[clamp(1.85rem,4.6vw,3.35rem)] font-semibold uppercase leading-[1.02] tracking-[0.03em]">
              <span className="block text-white">Let’s create</span>
              <span className="block text-white">the next</span>
              <span className="mt-1 block text-[#f7d764] drop-shadow-[0_0_16px_rgba(247,215,100,0.35)]">
                destination
              </span>
              <span className="block text-[#f7d764] drop-shadow-[0_0_16px_rgba(247,215,100,0.35)]">
                together.
              </span>
            </h1>
            <p className="mt-5 max-w-[28rem] text-[0.9rem] leading-[1.7] text-white/92 sm:text-[0.95rem]">
              We collaborate with government entities, brands, venues, developers
              and destination partners to create high-impact experiences that
              attract audiences, drive engagement and deliver real value.
            </p>
          </div>

          <ul className="mt-auto grid gap-3 pt-6 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5 lg:gap-0 lg:pt-10">
            {pillars.map((pillar, index) => (
              <li
                key={pillar.title}
                className={`flex min-w-0 items-center gap-3.5 rounded-xl border border-[#e6b92e]/30 bg-[#041024]/70 px-3.5 py-3.5 text-left shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-[2px] lg:block lg:rounded-none lg:border-0 lg:bg-transparent lg:px-2.5 lg:py-0 lg:text-center lg:shadow-none lg:backdrop-blur-none ${
                  index > 0 ? "lg:border-l lg:border-white/20" : ""
                }`}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#e6b92e]/35 bg-[#020a1c]/80 text-[#f7d764] drop-shadow-[0_0_12px_rgba(230,185,46,0.4)] lg:mx-auto lg:h-12 lg:w-12 lg:rounded-none lg:border-0 lg:bg-transparent">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <div className="min-w-0 flex-1 border-l border-[#e6b92e]/20 pl-3.5 lg:border-0 lg:pl-0">
                  <h2 className="text-[0.72rem] font-bold uppercase leading-snug tracking-[0.12em] !text-[#f7d764] sm:text-[0.74rem] lg:mt-3 lg:!text-white">
                    {pillar.title === "Co-Creation & Development" ? (
                      <>
                        Co-Creation
                        <span className="lg:block"> &amp; Development</span>
                      </>
                    ) : (
                      pillar.title
                    )}
                  </h2>
                  <p className="mt-1 text-[0.78rem] leading-relaxed text-white/95 lg:mx-auto lg:mt-2 lg:max-w-[13.5rem] lg:text-[0.78rem] lg:text-white/85">
                    {pillar.copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative flex flex-col lg:block">
        <div className="flex justify-center bg-[#020a1c] px-4 py-6 lg:absolute lg:inset-x-0 lg:top-[22%] lg:z-[2] lg:bg-transparent lg:py-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 rounded-full border-[1.5px] border-[#f7d764] bg-gradient-to-b from-[#f6d45f] via-[#e6b92e] to-[#b8861e] py-2.5 pl-8 pr-2.5 text-[#1a1404] shadow-[0_8px_28px_rgba(0,0,0,0.45),0_0_24px_rgba(230,185,46,0.35)] transition hover:brightness-110 sm:gap-4 sm:py-3 sm:pl-10 sm:pr-3"
          >
            <span className="text-center text-[0.66rem] font-extrabold uppercase leading-[1.2] tracking-[0.18em] sm:text-[0.74rem]">
              Let’s build
              <span className="block">the next experience</span>
            </span>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1a1404] text-[#f7d764] shadow-[inset_0_0_0_1px_rgba(247,215,100,0.35)] sm:h-10 sm:w-10"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M8.4 5.2v13.6L19 12 8.4 5.2Z" />
              </svg>
            </span>
          </Link>
        </div>

        <div className="relative h-[10.5rem] w-full overflow-hidden sm:h-[12.5rem] lg:h-[15rem] xl:h-[16.5rem]">
          <Image
            src="/images/partner/skyline-water.jpg"
            alt="Dubai skyline at night across the water"
            fill
            className="scale-[1.55] object-cover object-[center_44%]"
            sizes="100vw"
          />
          <div
            className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#020a1c] to-transparent"
            aria-hidden
          />
          <GoldTrail id="partner-trail-sky" className="-top-2" />
        </div>
      </div>
    </section>
  );
}
