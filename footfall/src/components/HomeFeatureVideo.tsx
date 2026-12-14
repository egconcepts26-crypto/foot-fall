"use client";

import { useEffect, useRef, useState } from "react";

function enableSound(el: HTMLVideoElement) {
  el.muted = false;
  el.defaultMuted = false;
  if (el.volume === 0) el.volume = 1;
  el.loop = true;
  try {
    el.removeAttribute("muted");
  } catch {
    /* ignore */
  }
}

let featureSoundUnlocked = false;

export function HomeFeatureVideo({
  id = "home-feature-video",
  src = "https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248515/home-feature-claw_qw9bp0.mp4",
  poster = "/videos/home-feature-claw-poster.jpg",
  label = "Play The Big Claw video",
  caption = true,
}: {
  id?: string;
  src?: string;
  poster?: string;
  label?: string;
  caption?: boolean;
}) {
  const [started, setStarted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const userMutedRef = useRef(false);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    const el = videoRef.current;
    const frame = frameRef.current;
    if (!el || !frame) return;

    el.loop = true;

    if (featureSoundUnlocked && !userMutedRef.current) {
      enableSound(el);
    } else {
      el.muted = true;
    }

    function tryPlay() {
      if (!el || userPausedRef.current || !inViewRef.current) return;
      if (!userMutedRef.current) {
        enableSound(el);
      } else {
        el.muted = true;
      }
      void el
        .play()
        .then(() => {
          setStarted(true);
        })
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
          !!entry &&
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.35;
        inViewRef.current = visible;
        if (visible) tryPlay();
        else pauseVideo();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75] },
    );
    observer.observe(frame);

    function unlock() {
      if (!el) return;
      featureSoundUnlocked = true;
      userMutedRef.current = false;
      userPausedRef.current = false;
      enableSound(el);
      tryPlay();
    }

    function onVolume() {
      if (!el) return;
      userMutedRef.current = el.muted || el.volume === 0;
    }
    function onPause() {
      if (!el) return;
      if (!el.ended && inViewRef.current) {
        userPausedRef.current = true;
      }
    }
    function onPlay() {
      userPausedRef.current = false;
      setStarted(true);
    }

    window.addEventListener("ff-entered", unlock);
    el.addEventListener("volumechange", onVolume);
    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    return () => {
      observer.disconnect();
      window.removeEventListener("ff-entered", unlock);
      el.removeEventListener("volumechange", onVolume);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
    };
  }, []);

  function playVideo() {
    const el = videoRef.current;
    if (!el) return;
    featureSoundUnlocked = true;
    userMutedRef.current = false;
    userPausedRef.current = false;
    enableSound(el);
    void el
      .play()
      .then(() => setStarted(true))
      .catch(() => undefined);
  }

  return (
    <section
      id={id}
      className="relative overflow-hidden bg-[#020a1c] py-4 sm:py-6"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div
          ref={frameRef}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[0.4rem] border-2 border-ff-gold shadow-[0_0_0_1px_rgba(230,185,46,0.22),0_0_12px_rgba(230,185,46,0.18),0_12px_50px_rgba(0,0,0,0.45)]"
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover object-center"
            src={src}
            poster={poster}
            loop
            playsInline
            preload="none"
            controls={started}
          />

          {!started ? (
            <button
              type="button"
              onClick={playVideo}
              className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/30"
              aria-label={label}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/85 bg-black/35 text-white shadow-[0_0_28px_rgba(0,0,0,0.35)] backdrop-blur-[2px] sm:h-[4.25rem] sm:w-[4.25rem]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-[42%] w-[42%] translate-x-[1px] fill-current"
                  aria-hidden
                >
                  <path d="M8 5.2v13.6L19.2 12 8 5.2Z" />
                </svg>
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {caption ? (
        <div className="relative px-4 py-8 sm:px-8 sm:py-10 lg:px-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e6b92e]/70 to-transparent"
            aria-hidden
          />
          <p className="text-center text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-white sm:text-[0.92rem]">
            Create value
            <span className="mx-3 text-[#f2cc4d]" aria-hidden>
              ·
            </span>
            Create engagement
          </p>
        </div>
      ) : null}
    </section>
  );
}
