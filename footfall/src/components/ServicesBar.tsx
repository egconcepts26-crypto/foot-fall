import Image from "next/image";
import { serviceIcons } from "@/components/Icons";
import { services } from "@/lib/content";

/**
 * `cards` — What We Deliver image cards (hero mockup).
 * `overlay` — legacy icon strip overlaid on the old curved hero band.
 */
export function ServicesBar({
  overlay = false,
  cards = false,
  compact = false,
}: {
  overlay?: boolean;
  cards?: boolean;
  compact?: boolean;
}) {
  if (cards) {
    return (
      <div
        className={[
          "mx-auto grid max-w-[1440px] grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5",
          compact
            ? "gap-1.5 sm:gap-2 lg:gap-2"
            : "gap-4 sm:gap-5 lg:gap-4 xl:gap-5",
        ].join(" ")}
      >
        {services.map((service) => {
          const Icon = serviceIcons[service.icon];
          return (
            <article
              key={`${service.line1}-${service.line2}`}
              className="group overflow-hidden rounded-[0.35rem] border-2 border-ff-gold/90 bg-[#031433]/75 shadow-[0_0_0_1px_rgba(230,185,46,0.2),0_0_12px_rgba(230,185,46,0.14)] transition hover:border-ff-gold hover:shadow-[0_0_0_1px_rgba(230,185,46,0.3),0_0_20px_rgba(230,185,46,0.22)]"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  compact ? "aspect-[16/6.5]" : "aspect-[16/11]"
                }`}
              >
                <Image
                  src={service.image}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#020a1c]/85 via-transparent to-transparent"
                  aria-hidden
                />
              </div>
              <div
                className={`flex flex-col items-center text-center ${
                  compact
                    ? "gap-0.5 px-1.5 py-1 sm:py-1.5"
                    : "gap-2.5 px-3 py-4 sm:gap-3 sm:py-5"
                }`}
              >
                <Icon
                  className={
                    compact
                      ? "h-4 w-4 text-shine-gold-static drop-shadow-[0_0_6px_rgba(242,204,77,0.55)] sm:h-5 sm:w-5"
                      : "h-8 w-8 text-shine-gold-static drop-shadow-[0_0_8px_rgba(242,204,77,0.55)] sm:h-9 sm:w-9"
                  }
                />
                <p
                  className={`font-display font-semibold uppercase leading-[1.2] ${
                    compact
                      ? "text-[0.48rem] tracking-[0.08em] sm:text-[0.52rem]"
                      : "text-[0.62rem] tracking-[0.14em] sm:text-[0.68rem] sm:tracking-[0.16em]"
                  }`}
                >
                  <span className="text-shine-gold block">{service.line1}</span>
                  <span className="text-shine-gold block">{service.line2}</span>
                </p>
              </div>
            </article>
          );
        })}
      </div>
    );
  }

  return (
    <section
      className={[
        "relative border-t border-ff-gold/40 bg-ff-green-deep",
        overlay
          ? "lg:absolute lg:inset-x-0 lg:bottom-[6%] lg:top-[80.5%] lg:border-t-0 lg:bg-transparent"
          : "border-b border-ff-gold/50",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5",
          overlay ? "lg:h-full lg:max-w-none lg:px-[5.9%]" : "",
        ].join(" ")}
      >
        {services.map((service, index) => {
          const Icon = serviceIcons[service.icon];
          return (
            <div
              key={`${service.line1}-${service.line2}`}
              className={[
                "relative flex flex-col items-center gap-3 px-3 py-8 text-center sm:gap-4 sm:py-10",
                "after:absolute after:right-0 after:top-6 after:bottom-6 after:w-px after:bg-ff-gold/40",
                overlay
                  ? "lg:justify-center lg:gap-[0.55vw] lg:px-[0.5vw] lg:py-0 lg:after:inset-y-[12%] lg:after:bg-ff-gold/70"
                  : "",
                index % 2 === 1 ? "after:hidden sm:after:block" : "",
                index % 3 === 2 ? "sm:after:hidden lg:after:block" : "",
                index === services.length - 1 ? "after:hidden" : "",
              ].join(" ")}
            >
              <Icon
                className={`h-9 w-9 text-ff-gold-light sm:h-10 sm:w-10 ${
                  overlay ? "lg:h-[2.9vw] lg:w-[2.9vw]" : ""
                }`}
              />
              <p
                className={`max-w-[11rem] font-display text-[0.6rem] font-semibold uppercase leading-[1.35] tracking-[0.16em] text-ff-gold-light sm:text-[0.65rem] ${
                  overlay
                    ? "lg:max-w-none lg:text-[1.05vw] lg:font-medium lg:tracking-[0.08em]"
                    : ""
                }`}
              >
                <span className="block">{service.line1}</span>
                <span className="block">{service.line2}</span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
