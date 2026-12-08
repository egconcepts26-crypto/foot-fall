import type { Metadata } from "next";
import { WhoWeAreTabs } from "@/components/WhoWeAreTabs";

export const metadata: Metadata = {
  description:
    "Who we are, our vision, our mission, the Formula of Attraction, and leadership behind FOOTFALL GLOBAL LLC.",
};

export default function AboutPage() {
  return <WhoWeAreTabs />;
}
