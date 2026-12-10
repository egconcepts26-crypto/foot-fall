"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";

const CATEGORIES = [
  { id: "all", label: "All Videos", icon: "play" },
  { id: "events", label: "Events", icon: "calendar" },
  { id: "attractions", label: "Attractions", icon: "star" },
  { id: "projects", label: "Projects", icon: "building" },
  { id: "behind", label: "Behind the Scenes", icon: "clapper" },
  { id: "media", label: "Media & Features", icon: "mic" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

type ArchiveVideo = {
  id: string;
  title: string;
  duration: string;
  poster: string;
  category: Exclude<CategoryId, "all">;
};

const VIDEOS: ArchiveVideo[] = [
  {
    id: "claw-highlights",
    title: "The Big Claw – Event Highlights",
    duration: "02:45",
    poster: "/images/videos/featured.jpg",
    category: "attractions",
  },
  {
    id: "signature",
    title: "Our Signature Experiences",
    duration: "03:18",
    poster: "/images/partner/skyline-water.jpg",
    category: "events",
  },
  {
    id: "community",
    title: "Community & Family Events",
    duration: "01:56",
    poster: "/images/videos/family.jpg",
    category: "events",
  },
  {
    id: "production",
    title: "Event Production Showcase",
    duration: "04:27",
    poster: "/images/videos/concert.jpg",
    category: "projects",
  },
  {
    id: "activations",
    title: "Our Activations in the UAE",
    duration: "02:12",
    poster: "/images/about/mission-claw.jpg",
    category: "attractions",
  },
  {
    id: "bts",
    title: "Behind the Scenes",
    duration: "02:38",
    poster: "/images/videos/bts.jpg",
    category: "behind",
  },
  {
    id: "future",
    title: "Our Future Projects",
    duration: "04:05",
    poster: "/images/hero-dubai.jpg",
    category: "projects",
  },
  {
    id: "media",
    title: "Media & Interviews",
    duration: "03:36",
    poster: "/images/videos/interview.jpg",
    category: "media",
  },
];

function CatIcon({ id }: { id: (typeof CATEGORIES)[number]["icon"] }) {
  const className = "h-3.5 w-3.5";
  switch (id) {
    case "play":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M8 5.5v13l11-6.5L8 5.5Z" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 10h16M8 3v4M16 3v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M12 3.6 14.4 9l5.8.5-4.4 3.8 1.4 5.7L12 16.2 6.8 19l1.4-5.7L3.8 9.5 9.6 9 12 3.6Z" />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M5 20V7l7-3 7 3v13H5Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 20v-6h4v6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "clapper":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <path d="M4 9h16v10H4V9Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M4 9 7.5 4h12L16 9" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "mic":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="9" y="3.5" width="6" height="10" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20M9 20h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

function PlayMark({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full border-2 border-white/85 bg-black/40 shadow-[0_0_24px_rgba(0,0,0,0.35)] backdrop-blur-[2px] ${className}`}
      aria-hidden
    >
      <svg viewBox="0 0 24 24" className="h-[42%] w-[42%] translate-x-[1px]" fill="white">
        <path d="M8 5.2v13.6L19.2 12 8 5.2Z" />
      </svg>
    </span>
  );
}

export function VideoArchive() {
  const [category, setCategory] = useState<CategoryId>("all");
  const [activeId, setActiveId] = useState(VIDEOS[0].id);
  const [comingSoon, setComingSoon] = useState(false);
  const resultsRef = useRef<HTMLUListElement>(null);

  const filtered = useMemo(
    () =>
      category === "all"
        ? VIDEOS
        : VIDEOS.filter((item) => item.category === category),
    [category],
  );

  const featured =
    VIDEOS.find((item) => item.id === activeId) ?? filtered[0] ?? VIDEOS[0];

  function selectCategory(id: CategoryId) {
    setCategory(id);
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function openVideo(id: string) {
    setActiveId(id);
    setComingSoon(false);
  }

  function onPlay() {
    setComingSoon(true);
  }

  return (
    <div className="relative z-[1] mx-auto max-w-[1440px] px-4 pb-14 sm:px-8 sm:pb-16 lg:px-12">
      <div className="-mt-5 flex justify-center pb-2 sm:-mt-7">
        <div className="max-w-full overflow-x-auto rounded-full border border-[#e6b92e]/80 bg-[#07101f]/95 shadow-[0_0_18px_rgba(230,185,46,0.16)] backdrop-blur-md [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max items-center gap-1 p-1.5">
            {CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectCategory(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.58rem] font-semibold uppercase tracking-[0.1em] transition sm:px-4 sm:text-[0.62rem] sm:tracking-[0.12em] ${
                    active
                      ? "bg-gradient-to-b from-[#f7d764] to-[#c9971f] text-[#1a1404]"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  <CatIcon id={item.icon} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-6 max-w-5xl sm:mt-8">
        <button
          type="button"
          onClick={onPlay}
          className="group relative block w-full overflow-hidden rounded-[1.1rem] border-[1.5px] border-[#e6b92e] shadow-[0_0_0_1px_rgba(230,185,46,0.25),0_0_40px_rgba(230,185,46,0.2),0_24px_60px_rgba(0,0,0,0.45)]"
          aria-label={`Play ${featured.title}`}
        >
          <span className="relative block aspect-[16/9] w-full">
            <Image
              src={featured.poster}
              alt={featured.title}
              fill
              priority
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <span className="absolute inset-0 bg-black/15" />
            <span className="absolute inset-0 flex items-center justify-center">
              <PlayMark className="h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[0.7rem] font-semibold tracking-wide text-white sm:bottom-4 sm:right-4 sm:text-sm">
              {featured.duration}
            </span>
          </span>
        </button>

        {comingSoon ? (
          <p
            className="mt-3 text-center text-[0.78rem] uppercase tracking-[0.16em] text-[#f2cc4d]"
            role="status"
          >
            Video coming soon
          </p>
        ) : null}

        <h2 className="mt-5 text-center font-display text-[clamp(1.35rem,3.2vw,2.35rem)] font-semibold tracking-[0.04em]">
          <span className="text-white">{featured.title}</span>
        </h2>
      </div>

      <ul
        ref={resultsRef}
        className="mx-auto mt-8 grid max-w-5xl scroll-mt-24 grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4"
      >
        {filtered.map((item) => {
          const selected = item.id === featured.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => openVideo(item.id)}
                className={`group w-full text-left ${
                  selected ? "opacity-100" : ""
                }`}
              >
                <span
                  className={`relative block aspect-[16/10] overflow-hidden rounded-lg border ${
                    selected
                      ? "border-[#f2cc4d] shadow-[0_0_18px_rgba(230,185,46,0.28)]"
                      : "border-white/10"
                  }`}
                >
                  <Image
                    src={item.poster}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
                  />
                  <span className="absolute inset-0 bg-black/20" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <PlayMark className="h-8 w-8 sm:h-10 sm:w-10" />
                  </span>
                  <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[0.58rem] font-semibold text-white">
                    {item.duration}
                  </span>
                </span>
                <span className="mt-2 block text-[0.68rem] font-medium leading-snug text-white/90 sm:text-[0.78rem]">
                  {item.title}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
