import type { Metadata } from "next";
import Image from "next/image";
import { VideoArchive } from "@/components/VideoArchive";

export const metadata: Metadata = {
  title: "Video Archive | FOOTFALL GLOBAL",
  description:
    "Explore FOOTFALL GLOBAL stories, events and experiences in the video archive.",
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

export default function VideosPage() {
  return (
    <section className="relative overflow-hidden bg-[#020a1c] pt-[5.5rem] sm:pt-[5.75rem] lg:pt-[6rem]">
      <div className="relative isolate min-h-[16.5rem] overflow-hidden sm:min-h-[20rem] lg:min-h-[24rem]">
        <div className="pointer-events-none absolute inset-0 sm:hidden">
          <Image
            src="/images/videos/hero.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[center_38%]"
            sizes="100vw"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[48%] overflow-hidden sm:block sm:w-[44%] [mask-image:linear-gradient(90deg,#000_58%,transparent)]">
          <Image
            src="/images/videos/hero.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[0%_32%] origin-left scale-[1.55]"
            sizes="48vw"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] overflow-hidden sm:block sm:w-[44%] [mask-image:linear-gradient(270deg,#000_58%,transparent)]">
          <Image
            src="/images/videos/hero.jpg"
            alt=""
            fill
            className="object-cover object-[100%_48%] origin-right scale-[1.55]"
            sizes="48vw"
          />
        </div>
        <div
          className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(2,10,28,0.2)_24%,rgba(2,10,28,0.62)_44%,rgba(2,10,28,0.62)_56%,rgba(2,10,28,0.2)_76%,transparent_100%)]"
          aria-hidden
        />
        <GoldTrail id="video-hero-top" className="top-0" />
        <div className="relative z-[1] mx-auto flex min-h-[16.5rem] max-w-[1440px] flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[20rem] sm:px-8 sm:py-10 lg:min-h-[24rem] lg:px-12">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-md border border-[#e6b92e]/70 text-[#f2cc4d] sm:h-14 sm:w-14">
            <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" fill="currentColor" aria-hidden>
              <path d="M4 7.2h12.2l3.8-3.2v16L16.2 16.8H4V7.2Z" />
            </svg>
          </div>
          <h1 className="font-display text-[clamp(1.85rem,5.2vw,4rem)] font-semibold uppercase tracking-[0.12em]">
            <span className="text-white">Video </span>
            <span className="bg-gradient-to-b from-[#fff3b0] via-[#f2cc4d] to-[#c9971f] bg-clip-text italic text-transparent">
              Archive
            </span>
          </h1>
          <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-white/85 sm:text-[0.78rem]">
            Explore our stories, events and experiences
          </p>
        </div>
        <GoldTrail id="video-hero-bot" flip className="bottom-0" />
      </div>

      <VideoArchive />
    </section>
  );
}
