import { Hero } from "@/components/Hero";
import { HomeCapabilities } from "@/components/HomeCapabilities";
import { HomeFeatureVideo } from "@/components/HomeFeatureVideo";
import { ProcessSection } from "@/components/ProcessSection";
import { ProofSection } from "@/components/ProofSection";

/** Homepage — redeploy trigger. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeCapabilities />
      <ProofSection />
      <HomeFeatureVideo />
      <ProcessSection />
    </>
  );
}
