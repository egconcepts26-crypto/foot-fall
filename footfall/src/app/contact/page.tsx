import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/ContactForm";
import { companyContact, socialLinks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us | FOOTFALL GLOBAL",
  description:
    "Let’s create extraordinary experiences together. Send FOOTFALL GLOBAL a message about your project, event or enquiry.",
};

function GoldTrail({
  id,
  flip = false,
  className = "",
}: {
  id: string;
  flip?: boolean;
  className?: string;
}) {
  const grad = `${id}-g`;
  const blur = `${id}-b`;
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 h-16 w-full sm:h-[4.5rem] ${className}`}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f2cc4d" stopOpacity="0" />
          <stop offset="0.12" stopColor="#e6b92e" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#fff6cf" stopOpacity="1" />
          <stop offset="0.88" stopColor="#e6b92e" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f2cc4d" stopOpacity="0" />
        </linearGradient>
        <filter id={blur} x="-8%" y="-80%" width="116%" height="260%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <path
        d={
          flip
            ? "M40 28 C 360 88, 1080 88, 1400 28"
            : "M40 72 C 360 12, 1080 12, 1400 72"
        }
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="2.25"
        filter={`url(#${blur})`}
      />
      <path
        d={
          flip
            ? "M40 28 C 360 88, 1080 88, 1400 28"
            : "M40 72 C 360 12, 1080 12, 1400 72"
        }
        fill="none"
        stroke={`url(#${grad})`}
        strokeWidth="1"
      />
    </svg>
  );
}

function GoldCornerLights() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden"
        aria-hidden
      >
        <div className="absolute left-[-10%] top-[-70%] h-44 w-[50%] rotate-[-10deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.58),transparent_68%)] blur-2xl" />
        <div className="absolute right-[-10%] top-[-70%] h-44 w-[50%] rotate-[10deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.58),transparent_68%)] blur-2xl" />
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 overflow-hidden"
        aria-hidden
      >
        <div className="absolute bottom-[-55%] left-[-10%] h-36 w-[48%] rotate-[8deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.4),transparent_68%)] blur-2xl" />
        <div className="absolute bottom-[-55%] right-[-10%] h-36 w-[48%] rotate-[-8deg] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,215,100,0.4),transparent_68%)] blur-2xl" />
      </div>
    </>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path
        d="M7.2 3.8h2.4l1.1 3.1-1.5 1.1a12.5 12.5 0 0 0 5.8 5.8l1.1-1.5 3.1 1.1v2.4c0 .8-.7 1.5-1.5 1.5C9.6 17.3 6.7 14.4 6.7 5.3c0-.8.7-1.5 1.5-1.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 7l8 6.2L20 7" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
      <path
        d="M12 21s6.5-6.2 6.5-11A6.5 6.5 0 0 0 5.5 10c0 4.8 6.5 11 6.5 11Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="10" r="2.1" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function SocialIcon({ id }: { id: (typeof socialLinks)[number]["id"] }) {
  const className = "h-4 w-4";
  switch (id) {
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M6.5 9.2H4V20h2.5V9.2ZM5.2 4A1.5 1.5 0 1 0 5.2 7a1.5 1.5 0 0 0 0-3ZM20 20h-2.5v-5.6c0-1.7-.7-2.3-1.8-2.3s-1.9.9-1.9 2.4V20H11V9.2h2.4v1.5c.5-.9 1.7-1.8 3.4-1.8 2.4 0 4.2 1.5 4.2 4.8V20Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="12" cy="12" r="3.4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="16.6" cy="7.4" r="0.9" fill="currentColor" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M21 8.4c-.2-1.3-1.2-2.2-2.5-2.4C16.6 5.7 12 5.7 12 5.7s-4.6 0-6.5.3C4.2 6.2 3.2 7.1 3 8.4 2.7 10.3 2.7 12 2.7 12s0 1.7.3 3.6c.2 1.3 1.2 2.2 2.5 2.4 1.9.3 6.5.3 6.5.3s4.6 0 6.5-.3c1.3-.2 2.3-1.1 2.5-2.4.3-1.9.3-3.6.3-3.6s0-1.7-.3-3.6ZM10.4 15.1V8.9L15.6 12l-5.2 3.1Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M14.2 4h2.2c.3 1.9 1.5 3.4 3.4 3.9v2.2c-1.2 0-2.3-.4-3.2-1v6.3A5.4 5.4 0 1 1 9.3 10v2.3a3.2 3.2 0 1 0 2.3 3V4h2.6Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
          <path d="M14.5 8.5V6.8c0-.7.5-1 1.2-1h1.6V3h-2.5C12.2 3 11 4.5 11 6.6v1.9H9v2.8h2V21h3.2v-9.7h2.3l.4-2.8h-2.7Z" />
        </svg>
      );
  }
}

function ContactRow({
  icon,
  label,
  href,
  value,
  external,
}: {
  icon: ReactNode;
  label: string;
  href: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li className="flex items-center gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#e6b92e]/70 bg-[#07101f]/55 text-[#f2cc4d] shadow-[0_0_16px_rgba(230,185,46,0.18)]">
        {icon}
      </span>
      <div>
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white">
          {label}
        </p>
        <a
          href={href}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          className="mt-0.5 inline-block text-[0.92rem] text-white/90 transition hover:text-[#f2cc4d]"
        >
          {value}
        </a>
      </div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#020a1c] pt-[5.5rem] sm:pt-[5.75rem] lg:pt-[6rem]">
      <div className="relative aspect-[16/9] w-full lg:absolute lg:inset-0 lg:aspect-auto">
        <Image
          src="/images/contact/plaza.jpg"
          alt="Night plaza with The Big Claw attraction"
          fill
          priority
          className="object-cover object-[center_55%]"
          sizes="100vw"
        />
        <div
          className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[linear-gradient(180deg,rgba(2,10,28,0.72)_0%,rgba(2,10,28,0.22)_28%,rgba(2,10,28,0.18)_58%,rgba(2,10,28,0.62)_100%)]"
          aria-hidden
        />
        <div
          className="hidden lg:block lg:absolute lg:inset-0 lg:bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(2,10,28,0.42)_100%)]"
          aria-hidden
        />
      </div>

      <GoldCornerLights />
      <GoldTrail id="contact-trail-top" className="top-0" />
      <GoldTrail id="contact-trail-bot" flip className="bottom-0" />

      <div className="relative z-[1] mx-auto flex min-h-[calc(100svh-5.5rem)] max-w-[1440px] flex-col px-4 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <header className="text-center">
          <h1 className="font-display text-[clamp(2.15rem,5.4vw,4.15rem)] font-semibold uppercase tracking-[0.14em] [text-shadow:0_2px_18px_rgba(0,0,0,0.55),0_0_32px_rgba(230,185,46,0.22)]">
            <span className="text-white">Contact us</span>
          </h1>
          <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-white sm:text-[0.78rem]">
            Let’s create extraordinary experiences together
          </p>
        </header>

        <div className="mt-8 grid flex-1 items-end gap-8 pb-6 lg:mt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.78fr)] lg:gap-8 xl:gap-10">
          <ContactForm />

          <div className="rounded-[1.35rem] border border-[#e6b92e]/75 bg-[#07101c]/85 p-6 shadow-[0_0_0_1px_rgba(230,185,46,0.28),0_0_36px_rgba(230,185,46,0.22),0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-[3px] sm:p-7">
            <ul className="space-y-7">
              <ContactRow
                icon={<IconPhone />}
                label="Call us"
                href={companyContact.phoneHref}
                value={companyContact.phoneDisplay}
              />
              <ContactRow
                icon={<IconMail />}
                label="Email us"
                href={companyContact.emailHref}
                value={companyContact.email}
              />
              <ContactRow
                icon={<IconPin />}
                label="Visit us"
                href={companyContact.mapsHref}
                value={companyContact.address}
                external
              />
            </ul>

            <div className="mt-10">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-white">
                Follow us
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#e6b92e]/70 bg-[#07101f]/55 text-[#f2cc4d] shadow-[0_0_12px_rgba(230,185,46,0.16)] transition hover:border-[#f2cc4d] hover:bg-[#f2cc4d]/10"
                  >
                    <SocialIcon id={link.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
