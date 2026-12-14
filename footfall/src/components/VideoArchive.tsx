"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ArchiveVideo = {
  id: string;
  title: string;
  duration: string;
  poster: string;
  src: string;
};

const VIDEOS: ArchiveVideo[] = [
  {
    id: "claw-01",
    title: "The Big Claw Machine",
    duration: "00:50",
    poster: "/videos/archive/thumbs/claw-01.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248515/home-feature-claw_qw9bp0.mp4",
  },
  {
    id: "claw-02",
    title: "The Big Claw – ADIHEX",
    duration: "00:21",
    poster: "/videos/archive/thumbs/claw-02.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248499/home-adihex-claw_wwqdrg.mp4",
  },
  {
    id: "all-occasions",
    title: "The Giant Claw – Every Occasion",
    duration: "02:57",
    poster: "/videos/archive/thumbs/all-occasions.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248517/all-occasions_pvr3n7.mp4",
  },
  {
    id: "birthday-claw",
    title: "Birthday Claw Machine",
    duration: "01:01",
    poster: "/videos/archive/thumbs/birthday-claw.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248509/birthday-claw_zpa4lz.mp4",
  },
  {
    id: "news-live-claw",
    title: "The Big Claw – Breaking News",
    duration: "01:53",
    poster: "/videos/archive/thumbs/news-live-claw.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248518/news-live-claw_c1vezq.mp4",
  },
  {
    id: "mascot-buddy",
    title: "Buddy the Welcomer",
    duration: "00:51",
    poster: "/videos/archive/thumbs/mascot-buddy.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248512/mascot-buddy_zcnx0b.mp4",
  },
  {
    id: "custom-plush",
    title: "Custom Plushes",
    duration: "01:29",
    poster: "/videos/archive/thumbs/custom-plush.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248509/custom-plush_rgxmho.mp4",
  },
  {
    id: "banking-claw",
    title: "Claw Machine for Banking",
    duration: "01:25",
    poster: "/videos/archive/thumbs/banking-claw.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248508/banking-claw_n0cupo.mp4",
  },
  {
    id: "digital-walkers",
    title: "Digital Walkers – Your Brand on the Move",
    duration: "00:23",
    poster: "/videos/archive/thumbs/digital-walkers.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248506/digital-walkers_mgugt1.mp4",
  },
  {
    id: "halloween-claw",
    title: "The Big Claw – Halloween Challenge",
    duration: "00:36",
    poster: "/videos/archive/thumbs/halloween-claw.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248509/halloween-claw_lpo454.mp4",
  },
  {
    id: "amal-interview",
    title: "Amal Interview",
    duration: "03:31",
    poster: "/videos/archive/thumbs/amal-interview.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248521/amal-interview_lh3grb.mp4",
  },
  {
    id: "promo-01",
    title: "Footfall Promotional",
    duration: "00:47",
    poster: "/videos/archive/promo-01.jpg",
    src: "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248512/promo-01_cdt4ej.mp4",
  },
];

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
  const [activeId, setActiveId] = useState(VIDEOS[0].id);
  const [started, setStarted] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false);
  const inViewRef = useRef(false);

  const featured = VIDEOS.find((item) => item.id === activeId) ?? VIDEOS[0];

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

  function openVideo(id: string) {
    userPausedRef.current = false;
    setActiveId(id);
    requestAnimationFrame(() => {
      const frame = frameRef.current;
      if (!frame) return;
      const top = Math.max(
        0,
        frame.getBoundingClientRect().top + window.scrollY - 96,
      );
      window.scrollTo({ top, behavior: "smooth" });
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
      <div className="relative mt-6 w-full sm:mt-8">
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

        <h2 className="mt-4 text-center font-display text-[clamp(1.35rem,3.2vw,2.35rem)] font-semibold tracking-[0.04em] sm:mt-5">
          <span className="text-white">{featured.title}</span>
        </h2>
      </div>

      <ul className="mt-8 grid w-full scroll-mt-24 grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
        {VIDEOS.map((item) => {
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
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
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
