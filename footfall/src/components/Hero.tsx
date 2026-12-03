import Image from "next/image";
import { ServicesBar } from "@/components/ServicesBar";

/**
 * Hero layout notes
 * - `public/images/hero-bg.jpg` is a 16:9 artwork with the gold curved frame
 *   baked in, so on lg+ the section locks to 16:9 and every size is expressed
 *   in `vw` so text / icons stay aligned with the artwork at any width.
 * - Below lg the artwork is cropped (object-cover), copy flows normally and
 *   the services bar sits underneath as a regular block.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ff-green-deep lg:aspect-[16/9]">
      <div className="relative min-h-[36rem] lg:absolute lg:inset-0 lg:min-h-0">
        {/* Mobile / tablet: portrait crop of the artwork */}
        <Image
          src="/images/hero-bg-mobile-v2.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center lg:hidden"
          sizes="100vw"
        />
        {/* Desktop (lg+): full 16:9 artwork, unchanged */}
        <Image
          src="/images/hero-bg.jpg"
          alt="FOOTFALL GLOBAL destination experience in Dubai at night"
          fill
          priority
          className="hidden object-cover lg:block lg:object-fill"
          sizes="100vw"
        />

        {/* Legibility overlays for the cropped (mobile / tablet) artwork only */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#020a1c]/85 via-[#020a1c]/45 to-transparent lg:hidden"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#020a1c]/70 via-transparent to-[#020a1c]/40 lg:hidden"
          aria-hidden
        />
        {/* Soft shade behind the copy on lg+ so it reads over the skyline */}
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-[#020a1c]/55 via-[#020a1c]/15 via-35% to-transparent to-55% lg:block"
          aria-hidden
        />

        <div className="fade-up relative max-w-xl px-4 pb-14 pt-32 sm:px-8 sm:pt-36 lg:absolute lg:left-[5.4%] lg:top-[16.8%] lg:max-w-none lg:p-0">
          <p className="text-[0.62rem] font-medium uppercase tracking-[0.26em] text-white sm:text-[0.7rem] lg:text-[0.95vw] lg:tracking-[0.2em]">
            Experiences <span className="mx-[0.35em]">•</span> Activations{" "}
            <span className="mx-[0.35em]">•</span> Festivals{" "}
            <span className="mx-[0.35em]">•</span> Destinations
          </p>

          <h1 className="mt-4 font-display uppercase lg:mt-[0.9vw]">
            <span className="block text-[clamp(1.75rem,7.5vw,2.75rem)] font-light leading-[1.08] tracking-[0.05em] text-white sm:text-[clamp(2.25rem,6vw,3.25rem)] lg:text-[3.2vw] lg:tracking-[0.04em]">
              Turning Spaces Into
            </span>
            <span
              className="mt-1 block bg-gradient-to-b from-[#fff2b8] via-[#f2cc4d] to-[#c9971f] bg-clip-text pr-[0.2em] text-[clamp(2.1rem,9.5vw,3.5rem)] font-bold italic leading-[1.05] tracking-[0.02em] text-transparent sm:text-[clamp(2.75rem,7.5vw,4rem)] lg:mt-[0.1vw] lg:text-[5.6vw]"
              style={{
                filter: "drop-shadow(0 0 0.9vw rgba(232,197,71,0.45))",
              }}
            >
              Destinations
            </span>
          </h1>

          <p className="mt-5 max-w-md text-[0.92rem] leading-relaxed text-white/90 sm:text-[1rem] lg:mt-[0.9vw] lg:max-w-[33vw] lg:text-[1.2vw] lg:leading-[1.4]">
            We create immersive experiences, iconic activations and large-scale
            destinations that attract, engage and leave a lasting impact.
          </p>

          <div className="mt-7 lg:mt-[1.5vw]">
            <a
              href="#brand-film"
              className="btn-outline-gold btn-hero-film inline-flex items-center gap-3 !px-5 !py-3 lg:gap-[0.7vw] lg:!px-[1.15vw] lg:!py-[0.6vw] lg:!text-[0.95vw] lg:!tracking-[0.06em]"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full border border-ff-gold text-ff-gold lg:h-[2vw] lg:w-[2vw]"
                aria-hidden
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 translate-x-[1px] fill-current lg:h-[0.8vw] lg:w-[0.8vw]"
                >
                  <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                </svg>
              </span>
              Watch Our Brand Film
            </a>
          </div>
        </div>
      </div>

      {/* Curved navy/gold band that carries the services row (lg+ only) */}
      <svg
        className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-[27%] w-full lg:block"
        viewBox="0 0 1000 152"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <linearGradient id="hero-band-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#031433" />
            <stop offset="1" stopColor="#020a1c" />
          </linearGradient>
          <linearGradient id="hero-band-edge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2cc4d" stopOpacity="0" />
            <stop offset="0.12" stopColor="#e6b92e" stopOpacity="0.85" />
            <stop offset="0.5" stopColor="#ffe9a0" />
            <stop offset="0.88" stopColor="#e6b92e" stopOpacity="0.85" />
            <stop offset="1" stopColor="#f2cc4d" stopOpacity="0" />
          </linearGradient>
          <filter id="hero-band-glow" x="-5%" y="-50%" width="110%" height="200%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        <path d="M0 0 Q500 76 1000 0 L1000 152 L0 152 Z" fill="url(#hero-band-fill)" />
        <path
          d="M0 0 Q500 76 1000 0"
          fill="none"
          stroke="url(#hero-band-edge)"
          strokeWidth="3"
          filter="url(#hero-band-glow)"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 0 Q500 76 1000 0"
          fill="none"
          stroke="url(#hero-band-edge)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
        <rect x="80" y="123" width="840" height="0.9" fill="url(#hero-band-edge)" />
      </svg>

      <ServicesBar overlay />
    </section>
  );
}
