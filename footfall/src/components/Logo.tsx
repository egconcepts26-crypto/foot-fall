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
      <span className="logo-crest h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11 xl:h-11 xl:w-11 2xl:h-12 2xl:w-12">
        <span className="logo-crest-mark" aria-hidden />
      </span>
      <span className="flex flex-col justify-center leading-none">
        <span className="ff-heading logo-wordmark-shine !font-bold text-[1.05rem] !tracking-[0.06em] sm:text-[1.2rem] md:text-[1.3rem] xl:text-[1.25rem] 2xl:text-[1.55rem]">
          FOOTFALL
        </span>
        <span className="logo-global mt-1 text-[0.48rem] font-bold uppercase tracking-[0.2em] sm:text-[0.55rem] sm:tracking-[0.22em] md:text-[0.58rem] 2xl:text-[0.65rem]">
          GLOBAL
        </span>
      </span>
    </Link>
  );
}
