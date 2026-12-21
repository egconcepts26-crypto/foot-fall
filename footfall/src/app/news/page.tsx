import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "News & Events | FOOTFALL GLOBAL",
  description:
    "Press coverage and event news from FOOTFALL GLOBAL — including UAE News 24/7 and Khaleej Times on The Big Claw launch across the UAE.",
};

const stories = [
  {
    source: "UAE News 24/7",
    date: "19 December 2026",
    href: "https://uaenews247.com/2026/12/19/footfall-global-launches-four-metre-claw-machine-for-malls-and-events-across-the-uae/",
    image: "/images/news/uae-news-247-big-claw.jpg",
    imageWidth: 640,
    imageHeight: 480,
    imageAlt:
      "FOOTFALL GLOBAL The Big Claw at ADIHEX 2026 — families, prizes and visitors, as featured in UAE News 24/7",
    title:
      "Footfall Global launches four-metre claw machine for malls and events across the UAE",
    excerpt:
      "Following its debut at ADIHEX 2026 in Abu Dhabi, The Big Claw is now available to businesses as an interactive attraction designed to increase visitor engagement and brand visibility.",
    cta: "Read the full story on UAE News 24/7",
  },
  {
    source: "Khaleej Times",
    date: "14 December 2026",
    href: "https://www.khaleejtimes.com/kt-network/footfall-global-launches-four-metre-claw-machine-for-malls-and-events-across-the-uae",
    image: "/images/news/khaleej-times-big-claw.jpg",
    imageWidth: 840,
    imageHeight: 474,
    imageAlt:
      "FOOTFALL GLOBAL The Big Claw at ADIHEX 2026 — crowds, prizes and visitors, as featured in Khaleej Times",
    title:
      "Footfall Global launches four-metre claw machine for malls and events across the UAE",
    excerpt:
      "The Big Claw made its debut at ADIHEX 2026 in Abu Dhabi, offering businesses an interactive entertainment concept designed to increase visitor engagement and brand visibility.",
    cta: "Read the full story on Khaleej Times",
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

export default function NewsPage() {
  return (
    <section className="relative overflow-hidden bg-[#020a1c] pt-[5.5rem] sm:pt-[5.75rem] lg:pt-[6rem]">
      <div className="relative isolate overflow-hidden sm:min-h-[18rem] lg:min-h-[22rem]">
        <div className="relative aspect-[16/7] w-full sm:hidden">
          <Image
            src="/images/attractions/claw.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[center_35%]"
            sizes="100vw"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] overflow-hidden sm:block sm:w-[44%] [mask-image:linear-gradient(90deg,#000_58%,transparent)]">
          <Image
            src="/images/attractions/claw.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[20%_30%] origin-left scale-[1.35]"
            sizes="48vw"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden sm:block sm:w-[44%] [mask-image:linear-gradient(270deg,#000_58%,transparent)]">
          <Image
            src="/images/attractions/claw.jpg"
            alt=""
            fill
            className="object-cover object-[80%_40%] origin-right scale-[1.35]"
            sizes="48vw"
          />
        </div>
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(2,10,28,0.2)_24%,rgba(2,10,28,0.62)_44%,rgba(2,10,28,0.62)_56%,rgba(2,10,28,0.2)_76%,transparent_100%)]"
          aria-hidden
        />
        <GoldTrail id="news-hero-top" className="top-0" />
        <div className="relative z-[1] mx-auto flex min-h-[16.5rem] max-w-[1440px] flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[18rem] sm:px-8 sm:py-10 lg:min-h-[22rem] lg:px-12">
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-[#f2cc4d] sm:text-[0.72rem]">
            Press & coverage
          </p>
          <h1 className="mt-3 font-display text-[clamp(1.85rem,5.2vw,4rem)] font-semibold uppercase tracking-[0.12em]">
            <span className="text-white">News </span>
            <span className="bg-gradient-to-b from-[#fff3b0] via-[#f2cc4d] to-[#c9971f] bg-clip-text italic text-transparent">
              & Events
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/85 sm:text-[0.78rem]">
            Stories from FOOTFALL destinations across the UAE
          </p>
        </div>
        <GoldTrail id="news-hero-bot" flip className="bottom-0" />
      </div>

      <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-12 sm:px-8 sm:py-16 lg:px-12">
        {stories.map((story, index) => (
          <article
            key={story.href}
            className="mx-auto max-w-4xl overflow-hidden border border-ff-gold/30 bg-ff-green/30"
          >
            <a
              href={story.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Image
                src={story.image}
                alt={story.imageAlt}
                width={story.imageWidth}
                height={story.imageHeight}
                className="h-auto w-full"
                sizes="(max-width: 896px) 100vw, 896px"
                priority={index === 0}
              />
            </a>

            <div className="border-t border-ff-gold/20 px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#f2cc4d]">
                {story.source} · {story.date}
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold uppercase leading-snug tracking-[0.06em] text-white sm:text-2xl lg:text-[1.65rem]">
                {story.title}
              </h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/80 sm:text-[0.95rem]">
                {story.excerpt}
              </p>
              <a
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex max-w-full items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[#f2cc4d] transition hover:text-[#fff3b0] sm:text-[0.78rem]"
              >
                {story.cta}
                <span aria-hidden>→</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
