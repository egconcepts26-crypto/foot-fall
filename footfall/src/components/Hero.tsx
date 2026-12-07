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
 * Homepage hero:
 * 1) Full-viewport cinematic background video (clear, unobstructed)
 * 2) Brand film + What We Deliver below
 */
export function Hero() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const filmRef = useRef<HTMLVideoElement>(null);
  const filmFrameRef = useRef<HTMLDivElement>(null);
  const userMutedRef = useRef(false);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = filmRef.current;
    const frame = filmFrameRef.current;
    if (!el || !frame) return;

    el.loop = true;

    if (brandFilmSoundUnlocked && !userMutedRef.current) {
      enableSound(el);
    } else {
      el.muted = true;
    }

    function tryPlay() {
      if (!el || userPausedRef.current || !inViewRef.current) return;
      if (brandFilmSoundUnlocked && !userMutedRef.current) {
        enableSound(el);
      } else {
        el.muted = true;
      }
      void el
        .play()
        .then(() => {
          setPlaying(true);
          setStarted(true);
        })
        .catch(() => {
          // Unmuted autoplay can fail after scroll — fall back to muted.
          if (!el.muted) {
            el.muted = true;
            void el
              .play()
              .then(() => {
                setPlaying(true);
                setStarted(true);
              })
              .catch(() => setPlaying(false));
          } else {
            setPlaying(false);
          }
        });
    }

    function pauseFilm() {
      if (!el || el.paused) return;
      el.pause();
      setPlaying(false);
    }

    // DeSousa-style: only play when ~35%+ of the player is on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible =
          !!entry &&
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.35;
        inViewRef.current = visible;
        if (visible) tryPlay();
        else pauseFilm();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.75] },
    );
    observer.observe(frame);

    function unlock() {
      if (!el) return;
      brandFilmSoundUnlocked = true;
      userMutedRef.current = false;
      userPausedRef.current = false;
      enableSound(el);
      tryPlay();
    }

    const film = el;
    function onVolume() {
      userMutedRef.current = film.muted || film.volume === 0;
    }
    function onPause() {
      // Native controls / user pause — don't auto-resume until they play again.
      if (!film.ended && inViewRef.current) {
        userPausedRef.current = true;
      }
      setPlaying(false);
    }
    function onPlay() {
      userPausedRef.current = false;
      setPlaying(true);
      setStarted(true);
    }

    window.addEventListener("ff-entered", unlock);
    film.addEventListener("volumechange", onVolume);
    film.addEventListener("pause", onPause);
    film.addEventListener("play", onPlay);
    return () => {
      observer.disconnect();
      window.removeEventListener("ff-entered", unlock);
      film.removeEventListener("volumechange", onVolume);
      film.removeEventListener("pause", onPause);
      film.removeEventListener("play", onPlay);
    };
  }, [isDesktop]);

  function playFilm() {
    const el = filmRef.current;
    if (!el) return;
    brandFilmSoundUnlocked = true;
    userMutedRef.current = false;
    userPausedRef.current = false;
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
    : "/videos/hero-promo-portrait.mp4";
  const filmPoster = isDesktop
    ? "/videos/hero-bg-landscape-poster.jpg"
    : "/videos/hero-promo-portrait-poster.jpg";

  const bgSrc = isDesktop
    ? "/videos/hero-landing-bg.mp4"
    : "/videos/hero-landing-bg-portrait.mp4";
  const bgPoster = isDesktop
    ? "/videos/hero-landing-bg-poster.jpg"
    : "/videos/hero-landing-bg-portrait-poster.jpg";

  return (
    <>
      {/* ——— 1) Cinematic background — full viewport, clearly visible ——— */}
      <section className="relative h-[100svh] min-h-[28rem] overflow-hidden bg-[#020a1c]">
        <div className="absolute inset-0" aria-hidden>
          <video
            key={bgSrc}
            className="absolute inset-0 h-full w-full object-cover object-[center_28%] lg:object-center"
            src={bgSrc}
            poster={bgPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          {/* Very light wash — skyline / footage stays clear */}
          <div className="absolute inset-0 bg-[#020a1c]/18 lg:bg-[#020a1c]/22" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020a1c]/75 via-transparent to-[#020a1c]/35" />
        </div>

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

        <button
          type="button"
          onClick={() =>
            document
              .getElementById("brand-film-section")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          className="absolute bottom-6 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-1.5 text-white/80 transition hover:text-ff-gold sm:bottom-8"
          aria-label="Scroll to brand film"
        >
          <span className="text-[0.55rem] font-semibold uppercase tracking-[0.28em]">
            Discover
          </span>
          <span
            className="block h-8 w-px bg-gradient-to-b from-ff-gold to-transparent"
            aria-hidden
          />
        </button>
      </section>

      {/* ——— 2) Brand film + What We Deliver ——— */}
      <section
        id="brand-film-section"
        className="relative overflow-hidden bg-[#020a1c] pb-8 pt-10 sm:pb-10 sm:pt-12 lg:pb-12 lg:pt-14"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_0%,rgba(12,42,85,0.45),transparent_50%),radial-gradient(ellipse_at_10%_100%,rgba(230,185,46,0.05),transparent_40%)]"
          aria-hidden
        />

        <div className="relative z-[2] mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-10 lg:px-12 xl:gap-12">
          <div className="fade-up max-w-xl lg:max-w-none">
            <div className="flex items-center gap-3">
              <p className="text-shine-gold text-[0.6rem] font-semibold uppercase tracking-[0.3em] sm:text-[0.68rem]">
                Our Brand Film
              </p>
              <span className="line-shine-gold h-px w-12 sm:w-16" aria-hidden />
            </div>

            <h2 className="text-shine-white mt-3 font-display text-[clamp(1.55rem,3.8vw,2.65rem)] font-semibold uppercase leading-[1.05] tracking-[0.05em] sm:mt-4">
              Experience
              <span className="block">Footfall Global</span>
            </h2>

            <p className="mt-3 max-w-[28rem] text-[0.9rem] leading-[1.55] text-white/85 sm:mt-4 sm:text-[0.98rem]">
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
                  <svg
                    viewBox="0 0 24 24"
                    className="h-3 w-3 translate-x-[1px] fill-current"
                  >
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

          <div className="fade-up relative w-full min-w-0">
            <div className="relative overflow-hidden rounded-[0.4rem] border-2 border-ff-gold shadow-[0_0_0_1px_rgba(230,185,46,0.22),0_0_12px_rgba(230,185,46,0.18),0_12px_50px_rgba(0,0,0,0.45)]">
              <div
                ref={filmFrameRef}
                className="relative mx-auto aspect-[9/16] w-full max-w-[18rem] sm:max-w-[20rem] lg:mx-0 lg:aspect-[16/9.4] lg:max-w-none"
              >
                <video
                  key={filmSrc}
                  ref={filmRef}
                  id="brand-film"
                  className="absolute inset-0 h-full w-full object-cover"
                  src={filmSrc}
                  poster={filmPoster}
                  loop
                  playsInline
                  preload="none"
                  controls={started}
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

        <div className="relative z-[2] mx-auto mt-10 w-full max-w-[1440px] px-4 sm:mt-12 sm:px-8 lg:mt-14 lg:px-12">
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
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-10 w-full sm:h-12"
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
            <filter
              id="hero-trail-bot-blur"
              x="-10%"
              y="-80%"
              width="120%"
              height="260%"
            >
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
    </>
  );
}
