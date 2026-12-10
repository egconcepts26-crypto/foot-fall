"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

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
  src: string;
  category: Exclude<CategoryId, "all">;
};

const VIDEOS: ArchiveVideo[] = [
  {
    id: "claw-01",
    title: "The Big Claw Machine",
    duration: "00:50",
    poster: "/videos/home-feature-claw-poster.jpg",
    src: "/videos/home-feature-claw.mp4",
    category: "attractions",
  },
  {
    id: "claw-02",
    title: "The Big Claw – ADIHEX",
    duration: "00:21",
    poster: "/videos/home-adihex-claw.jpg",
    src: "/videos/home-adihex-claw.mp4",
    category: "behind",
  },
  {
    id: "mascot-buddy",
    title: "Buddy the Welcomer",
    duration: "00:51",
    poster: "/videos/archive/mascot-buddy.jpg",
    src: "/videos/archive/mascot-buddy.mp4",
    category: "attractions",
  },
  {
    id: "custom-plush",
    title: "Custom Plushes",
    duration: "01:29",
    poster: "/videos/archive/custom-plush.jpg",
    src: "/videos/archive/custom-plush.mp4",
    category: "attractions",
  },
  {
    id: "banking-claw",
    title: "Claw Machine for Banking",
    duration: "01:25",
    poster: "/videos/archive/banking-claw.jpg",
    src: "/videos/archive/banking-claw.mp4",
    category: "projects",
  },
  {
    id: "petcarnival",
    title: "PetCarnival Abu Dhabi 2027",
    duration: "01:31",
    poster: "/videos/archive/petcarnival.jpg",
    src: "/videos/archive/petcarnival.mp4",
    category: "events",
  },
  {
    id: "promo-01",
    title: "Footfall Promotional",
    duration: "00:47",
    poster: "/videos/archive/promo-01.jpg",
    src: "/videos/archive/promo-01.mp4",
    category: "events",
  },
  {
    id: "amal-interview",
    title: "Amal Interview",
    duration: "03:31",
    poster: "/videos/archive/amal-interview.jpg",
    src: "/videos/archive/amal-interview.mp4",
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
  const [started, setStarted] = useState(false);
  const resultsRef = useRef<HTMLUListElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(false);

  const filtered = useMemo(
    () =>
      category === "all"
        ? VIDEOS
        : VIDEOS.filter((item) => item.category === category),
    [category],
  );

  const featured =
    filtered.find((item) => item.id === activeId) ?? filtered[0] ?? VIDEOS[0];

  useEffect(() => {
    const el = videoRef.current;
    const frame = frameRef.current;
    if (!el || !frame) return;

    userPausedRef.current = false;
    inViewRef.current = false;
    setStarted(false);
    el.loop = true;

    function tryPlay() {
      if (!el || userPausedRef.current || !inViewRef.current) return;
      if (!userMutedRef.current) {
        el.muted = false;
        el.defaultMuted = false;
        if (el.volume === 0) el.volume = 1;
      } else {
        el.muted = true;
      }
      void el
        .play()
        .then(() => setStarted(true))
        .catch(() => {
          if (!el.muted) {
            el.muted = true;
            void el
              .play()
              .then(() => setStarted(true))
              .catch(() => undefined);
          }
        });
    }

    function pauseVideo() {
      if (!el || el.paused) return;
      el.pause();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible =
          !!entry && entry.isIntersecting && entry.intersectionRatio >= 0.35;
        inViewRef.current = visible;
        if (visible) tryPlay();
        else pauseVideo();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75] },
    );
    observer.observe(frame);

    function onVolume() {
      if (!el) return;
      userMutedRef.current = el.muted || el.volume === 0;
    }
    function onPause() {
      if (!el) return;
      if (!el.ended && inViewRef.current) userPausedRef.current = true;
    }
    function onPlay() {
      userPausedRef.current = false;
      setStarted(true);
    }

    el.addEventListener("volumechange", onVolume);
    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    return () => {
      observer.disconnect();
      el.removeEventListener("volumechange", onVolume);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
    };
  }, [featured.src]);

  function selectCategory(id: CategoryId) {
    const next =
      id === "all" ? VIDEOS : VIDEOS.filter((item) => item.category === id);
    setCategory(id);
    setActiveId((current) =>
      next.some((item) => item.id === current) ? current : (next[0]?.id ?? current),
    );
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function openVideo(id: string) {
    userPausedRef.current = false;
    setActiveId(id);
    requestAnimationFrame(() => {
      frameRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  function playFeatured() {
    const el = videoRef.current;
    if (!el) return;
    userPausedRef.current = false;
    inViewRef.current = true;
    el.muted = false;
    void el.play().then(() => setStarted(true)).catch(() => undefined);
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
        <div
          ref={frameRef}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.1rem] border-[1.5px] border-[#e6b92e] bg-black shadow-[0_0_0_1px_rgba(230,185,46,0.25),0_0_40px_rgba(230,185,46,0.2),0_24px_60px_rgba(0,0,0,0.45)]"
        >
          <video
            key={featured.id}
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            src={featured.src}
            poster={featured.poster}
            loop
            playsInline
            preload="metadata"
            controls={started}
          />
          {!started ? (
            <button
              type="button"
              onClick={playFeatured}
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/30"
              aria-label={`Play ${featured.title}`}
            >
              <PlayMark className="h-14 w-14 sm:h-[4.5rem] sm:w-[4.5rem]" />
              <span className="absolute bottom-3 right-3 rounded-md bg-black/75 px-2 py-1 text-[0.7rem] font-semibold tracking-wide text-white sm:bottom-4 sm:right-4 sm:text-sm">
                {featured.duration}
              </span>
            </button>
          ) : null}
        </div>

        <h2 className="mt-5 text-center font-display text-[clamp(1.35rem,3.2vw,2.35rem)] font-semibold tracking-[0.04em]">
          <span className="text-white">{featured.title}</span>
        </h2>
      </div>

      <ul
        ref={resultsRef}
        className="mx-auto mt-8 grid max-w-5xl scroll-mt-24 grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4"
      >
        {filtered.length === 0 ? (
          <li className="col-span-full py-8 text-center text-[0.78rem] uppercase tracking-[0.16em] text-white/70">
            No videos in this category yet
          </li>
        ) : null}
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
