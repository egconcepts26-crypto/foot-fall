export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Who We Are" },
  { href: "/experiences", label: "Our Attractions" },
  { href: "/videos", label: "Video Archive" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/contact", label: "Contact Us" },
] as const;

/** Official FOOTFALL company contact details (Footer). */
export const companyContact = {
  email: "info@footfall.ae",
  emailHref: "mailto:info@footfall.ae",
  phone: "04 5064510",
  phoneDisplay: "+971 4 506 4510",
  phoneHref: "tel:+97145064510",
  poBox: "P.O. Box 417541",
  address: "Dubai, United Arab Emirates",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Dubai%2C%20United%20Arab%20Emirates",
  website: "www.footfall.ae",
  websiteHref: "https://www.footfall.ae",
} as const;

export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/search/results/all/?keywords=FOOTFALL%20GLOBAL",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/footfall.global?jplx=cmR5czNxaThxazc4",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/results?search_query=FOOTFALL+GLOBAL",
  },
  {
    id: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/search?q=FOOTFALL%20GLOBAL",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/search/top?q=FOOTFALL%20GLOBAL",
  },
] as const;

export const services = [
  {
    line1: "Large",
    line2: "Audiences",
    icon: "crowd",
    image: "/images/deliver/large-audiences.jpg",
  },
  {
    line1: "Iconic",
    line2: "Attractions",
    icon: "star",
    image: "/images/deliver/iconic-attractions.jpg",
  },
  {
    line1: "Experiential",
    line2: "Activations",
    icon: "layers",
    image: "/images/deliver/experiential-activations.jpg",
  },
  {
    line1: "Festivals",
    line2: "& Events",
    icon: "calendar",
    image: "/images/deliver/festivals-events.jpg",
  },
  {
    line1: "Destination",
    line2: "Experiences",
    icon: "pin",
    image: "/images/deliver/destination-experiences.jpg",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Attract",
    copy: "Create something impossible to ignore.",
  },
  {
    number: "02",
    title: "Engage",
    copy: "Give people a reason to participate.",
  },
  {
    number: "03",
    title: "Experience",
    copy: "Make the interaction memorable.",
  },
  {
    number: "04",
    title: "Capture",
    copy: "Turn participation into measurable engagement.",
  },
  {
    number: "05",
    title: "Connect",
    copy: "Build a relationship beyond the event.",
  },
] as const;

export const featuredExperiences = [
  {
    title: "The Giant Claw",
    description:
      "A familiar game transformed into an event landmark. Scale creates curiosity. Participation creates entertainment. Queues create further curiosity.",
    image: "/images/exp-claw.png",
    href: "/experiences#giant-claw",
  },
  {
    title: "The Gift Tree",
    description:
      "Discovery creates engagement. A branded display becomes a physical discovery experience — when the audience interacts with the branding, the branding becomes part of the memory.",
    image: "/images/exp-touch.png",
    href: "/experiences#gift-tree",
  },
  {
    title: "Walking LED Media",
    description:
      "Take the message to the crowd. Mobile digital content moves through exhibitions, malls and event environments as audience attraction and directional media.",
    image: "/images/exp-led.png",
    href: "/experiences#walking-led",
  },
] as const;

export const proofPoints = [
  "1,200+ Leads",
  "50k+ Shares",
  "Brand Awareness",
  "A Stronger Cause",
] as const;

export const homeCapabilities = [
  { title: "Experiential Activations", icon: "layers" },
  { title: "Digital Experiences", icon: "phone" },
  { title: "Event Technology", icon: "gear" },
  { title: "Drone Management", icon: "drone" },
  { title: "Event Environments", icon: "chair" },
  { title: "Consultation & Development", icon: "consult" },
] as const;

export const aboutSections = [
  { id: "who", label: "Who We Are" },
  { id: "vision", label: "Our Vision" },
  { id: "mission", label: "Our Mission" },
  { id: "formula", label: "Formula of Attraction" },
  { id: "leadership", label: "Leadership" },
] as const;
