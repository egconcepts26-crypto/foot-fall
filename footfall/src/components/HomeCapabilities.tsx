import { capabilityIcons } from "@/components/Icons";
import { homeCapabilities } from "@/lib/content";

export function HomeCapabilities() {
  return (
    <section className="relative overflow-hidden border-y border-[#e6b92e]/25 bg-[#020a1c]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e6b92e]/70 to-transparent"
        aria-hidden
      />
      <ul className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        {homeCapabilities.map((item, index) => {
          const Icon = capabilityIcons[item.icon];
          return (
            <li
              key={item.title}
              className={`relative flex flex-col items-center gap-3 px-3 py-8 text-center sm:gap-3.5 sm:py-10 ${
                index < homeCapabilities.length - 1
                  ? "lg:after:absolute lg:after:inset-y-5 lg:after:right-0 lg:after:w-px lg:after:bg-[#e6b92e]/35"
                  : ""
              }`}
            >
              <Icon className="h-8 w-8 text-[#f2cc4d] sm:h-9 sm:w-9" />
              <p className="max-w-[9.5rem] text-[0.58rem] font-semibold uppercase leading-snug tracking-[0.14em] text-white sm:text-[0.62rem]">
                {item.title}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
