import { ScrollSceneLoader } from "@/components/visuals/scroll-scene-loader";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Trust } from "@/components/sections/trust";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <ScrollSceneLoader />
      <Hero />
      <Services />
      <Trust />
      <FinalCta />
    </>
  );
}
