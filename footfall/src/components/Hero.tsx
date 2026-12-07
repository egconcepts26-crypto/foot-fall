"use client";

import { useEffect, useRef, useState } from "react";
import { ServicesBar } from "@/components/ServicesBar";

const BRAND_FILM_DURATION = "00:47";

/** Unmute once (launch / Watch Full Video). After that, respect the user's mute control. */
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

/** Once the user enters (or presses Watch), keep audio unmuted across remounts. */
let brandFilmSoundUnlocked = false;

/**
 * First-screen hero: copy + player + What We Deliver.
 * Player stays below the fixed header (no upward centering overflow).
 */

export function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const filmRef = useRef<HTMLVideoElement>(null);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = filmRef.current;
    if (!el) return;

    el.loop = true;

    // Start with sound if already unlocked; otherwise muted until enter gesture
    if (brandFilmSoundUnlocked && !userMutedRef.current) {
      enableSound(el);
    } else {
      el.muted = true;
    }

    void el.play().then(() => {
      setPlaying(true);
      setStarted(true);
    }).catch(() => setPlaying(false));

    function unlock() {
      if (!el) return;
      brandFilmSoundUnlocked = true;
      userMutedRef.current = false;
      enableSound(el);
      void el.play().then(() => {
        setPlaying(true);
        setStarted(true);
      }).catch(() => undefined);
    }

    const film = el;
    function onVolume() {
      userMutedRef.current = film.muted || film.volume === 0;
    }

    window.addEventListener("ff-entered", unlock);
    film.addEventListener("volumechange", onVolume);
    return () => {
      window.removeEventListener("ff-entered", unlock);
      film.removeEventListener("volumechange", onVolume);
    };
  }, [isDesktop]);

  function playFilm() {
    const el = filmRef.current;
    if (!el) return;
    brandFilmSoundUnlocked = true;
    userMutedRef.current = false;
    enableSound(el);
    void el
      .play()
      .then(() => {
        setPlaying(true);
        setStarted(true);
      })
      .catch(() => setPlaying(false));
  }

  const filmSrc = isDesktop
    ? "/videos/hero-bg-landscape.mp4"
    : "/videos/hero-bg-portrait.mp4";
  const filmPoster = isDesktop
    ? "/videos/hero-bg-landscape-poster.jpg"
    : "/videos/hero-bg-portrait-poster.jpg";

  const bgSrc = isDesktop
    ? "/videos/hero-landing-bg.mp4"
    : "/videos/hero-landing-bg-portrait.mp4";
  const bgPoster = isDesktop
    ? "/videos/hero-landing-bg-poster.jpg"
    : "/videos/hero-landing-bg-portrait-poster.jpg";

  return (
    <section className="relative overflow-hidden bg-[#020a1c] lg:flex lg:min-h-[100svh] lg:flex-col [@media(min-height:860px)]:lg:h-[100svh] [@media(min-height:860px)]:lg:overflow-hidden">
      {/* Full-bleed landing video background (muted loop) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <video
          key={bgSrc}
          className="absolute inset-0 h-full w-full object-cover"
          src={bgSrc}
          poster={bgPoster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        {/* Lighter navy wash — footage stays visible, text still readable */}
        <div className="absolute inset-0 bg-[#020a1c]/38" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_35%,rgba(12,42,85,0.22)_0%,rgba(2,10,28,0.52)_58%,rgba(1,5,14,0.72)_100%)]" />
      </div>

      {/* Top gold trail — sits under the header, not over content */}
      <svg
        className="pointer-events-none absolute inset-x-0 top-[4.5rem] z-[1] h-10 w-full sm:top-[5rem] lg:h-12"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-trail-top" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2cc4d" stopOpacity="0" />
            <stop offset="0.18" stopColor="#e6b92e" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#fff6cf" stopOpacity="1" />
            <stop offset="0.82" stopColor="#e6b92e" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f2cc4d" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-trail-blur" x="-10%" y="-80%" width="120%" height="260%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path
          d="M80 50 C 400 12, 1040 12, 1360 50"
          fill="none"
          stroke="url(#hero-trail-top)"
          strokeWidth="2"
          filter="url(#hero-trail-blur)"
        />
        <path
          d="M80 50 C 400 12, 1040 12, 1360 50"
          fill="none"
          stroke="url(#hero-trail-top)"
          strokeWidth="1"
        />
      </svg>

      {/*
        Brand film row — top-aligned, clipped inside the flex area so a tall
        player cannot spill over the What We Deliver cards on short screens.
      */}
      <div className="relative z-[2] mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-start gap-5 px-4 pb-4 pt-[6.75rem] sm:gap-6 sm:px-8 sm:pt-[7.25rem] lg:min-h-0 lg:grid-cols-[1fr_1.15fr] lg:gap-6 lg:overflow-hidden lg:px-12 lg:pb-3 lg:pt-[7rem] xl:grid-cols-[0.95fr_1.25fr] xl:gap-8">
        <div className="fade-up max-w-xl self-start lg:max-w-none lg:pt-2 xl:self-center xl:pt-0">
          <div className="flex items-center gap-3">
            <p className="text-shine-gold text-[0.6rem] font-semibold uppercase tracking-[0.3em] sm:text-[0.68rem]">
              Our Brand Film
            </p>
            <span
              className="line-shine-gold h-px w-12 sm:w-16"
              aria-hidden
            />
          </div>

          <h1 className="text-shine-white mt-3 font-display text-[clamp(1.55rem,3.8vw,2.65rem)] font-semibold uppercase leading-[1.05] tracking-[0.05em] sm:mt-4">
            Experience
            <span className="block">Footfall Global</span>
          </h1>

          <p className="mt-3 max-w-[28rem] text-[0.88rem] leading-[1.55] text-white/85 sm:mt-4 sm:text-[0.95rem]">
            See how we turn ideas into iconic experiences, dynamic activations
            and destinations people love.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-6">
            <button
              type="button"
              onClick={playFilm}
              className="btn-outline-gold btn-hero-film inline-flex items-center gap-3 !px-5 !py-3"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full border border-ff-gold text-shine-gold-static"
                aria-hidden
              >
                <svg viewBox="0 0 24 24" className="h-3 w-3 translate-x-[1px] fill-current">
                  <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                </svg>
              </span>
              Watch Full Video
            </button>
            <span className="text-shine-gold font-display text-[0.88rem] font-semibold tracking-[0.16em]">
              {BRAND_FILM_DURATION}
            </span>
          </div>
        </div>

        {/* Player — capped height so it never covers the deliver cards */}
        <div className="fade-up relative w-full min-w-0 self-start xl:self-center">
          <div className="relative overflow-hidden rounded-[0.4rem] border-2 border-ff-gold shadow-[0_0_0_1px_rgba(230,185,46,0.22),0_0_12px_rgba(230,185,46,0.18),0_12px_50px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[16/10] max-h-[min(32svh,17rem)] w-full sm:max-h-[min(34svh,18.5rem)] lg:aspect-[16/9.5] lg:max-h-[min(34svh,19rem)] xl:max-h-[min(38svh,22rem)]">
              <video
                key={filmSrc}
                ref={filmRef}
                id="brand-film"
                className="absolute inset-0 h-full w-full object-cover"
                src={filmSrc}
                poster={filmPoster}
                autoPlay
                loop
                playsInline
                preload="auto"
                controls={started}
                onPlay={() => {
                  setPlaying(true);
                  setStarted(true);
                }}
                onPause={() => setPlaying(false)}
              />

              {!started ? (
                <button
                  type="button"
                  onClick={playFilm}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/30"
                  aria-label="Play brand film"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/85 bg-white/15 text-white backdrop-blur-sm lg:h-16 lg:w-16">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 translate-x-[2px] fill-current lg:h-7 lg:w-7"
                      aria-hidden
                    >
                      <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                    </svg>
                  </span>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Cards — clear space under the player; never overlapped */}
      <div className="relative z-[3] mx-auto w-full max-w-[1440px] shrink-0 px-4 pb-6 pt-5 sm:px-8 lg:px-12 lg:pb-5 lg:pt-4 xl:pt-6">
        <div className="mb-2.5 flex items-center justify-center gap-4 sm:mb-3">
          <span
            className="line-shine-gold h-px max-w-[9rem] flex-1 sm:max-w-[14rem]"
            aria-hidden
          />
          <h2 className="text-shine-gold shrink-0 font-display text-[0.75rem] font-semibold uppercase tracking-[0.3em] sm:text-[0.88rem]">
            What We Deliver
          </h2>
          <span
            className="line-shine-gold h-px max-w-[9rem] flex-1 sm:max-w-[14rem]"
            aria-hidden
          />
        </div>

        <ServicesBar cards compact />
      </div>

      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[8%] w-full"
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-trail-bot" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2cc4d" stopOpacity="0" />
            <stop offset="0.18" stopColor="#e6b92e" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#fff6cf" stopOpacity="1" />
            <stop offset="0.82" stopColor="#e6b92e" stopOpacity="0.55" />
            <stop offset="1" stopColor="#f2cc4d" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-trail-bot-blur" x="-10%" y="-80%" width="120%" height="260%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path
          d="M60 20 C 400 75, 1040 75, 1380 20"
          fill="none"
          stroke="url(#hero-trail-bot)"
          strokeWidth="2"
          filter="url(#hero-trail-bot-blur)"
        />
        <path
          d="M60 20 C 400 75, 1040 75, 1380 20"
          fill="none"
          stroke="url(#hero-trail-bot)"
          strokeWidth="1"
        />
      </svg>
    </section>
  );
}
