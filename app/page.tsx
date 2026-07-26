import { ScrollSceneLoader } from "@/components/visuals/scroll-scene-loader";
import { Hero } from "@/components/sections/hero";
import { Problema } from "@/components/sections/problema";
import { Services } from "@/components/sections/services";
import { Trust } from "@/components/sections/trust";
import { Prova } from "@/components/sections/prova";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <ScrollSceneLoader />
      <Hero />
      <Problema />
      <Services />
      <Trust />
      <Prova />
      <Faq />
      <FinalCta />
    </>
  );
}
