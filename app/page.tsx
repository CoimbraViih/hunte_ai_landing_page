import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Trust } from "@/components/sections/trust";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Trust />
      <FinalCta />
    </>
  );
}
