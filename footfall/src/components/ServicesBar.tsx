import { serviceIcons } from "@/components/Icons";
import { services } from "@/lib/content";

/**
 * `overlay` — on lg+ the bar is placed inside the curved bottom band of the
 * hero artwork (transparent, sized in vw). Below lg it is a normal block.
 */
export function ServicesBar({ overlay = false }: { overlay?: boolean }) {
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
