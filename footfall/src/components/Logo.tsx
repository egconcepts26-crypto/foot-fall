import Link from "next/link";

type LogoProps = {
  className?: string;
  href?: string;
};

/** Official FOOTFALL brand logo lockup — gold crest + wordmark (matches hero "Destinations" gold) */
export function Logo({ className = "", href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      className={`inline-flex shrink-0 items-center gap-2.5 sm:gap-3.5 ${className}`}
      aria-label="FOOTFALL GLOBAL LLC home"
    >
      <span className="logo-crest h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 xl:h-16 xl:w-16">
        <span className="logo-crest-mark" aria-hidden />
      </span>
      <span className="flex flex-col justify-center leading-none">
        <span className="ff-heading logo-wordmark-shine !font-bold text-[1.25rem] !tracking-[0.08em] sm:text-[1.5rem] md:text-[1.65rem] xl:text-[1.9rem]">
          FOOTFALL
        </span>
        <span className="logo-global mt-1.5 text-[0.55rem] font-bold uppercase tracking-[0.24em] sm:mt-1.5 sm:text-[0.62rem] sm:tracking-[0.26em] md:text-[0.68rem] xl:text-[0.72rem]">
          GLOBAL
        </span>
      </span>
    </Link>
  );
}
