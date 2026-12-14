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
      <HomeFeatureVideo
        id="home-adihex-video"
        src="https://res.cloudinary.com/dx5uoszbk/video/upload/v1797248499/home-adihex-claw_wwqdrg.mp4"
        poster="/videos/home-adihex-claw-poster.jpg"
        label="Play proof of concept at ADIHEX"
        caption
      />
      <ProcessSection />
    </>
  );
}
