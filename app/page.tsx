import { Hero } from "@/components/home/Hero";
import { ServiceMarquee } from "@/components/home/ServiceMarquee";
import { Experience } from "@/components/home/Experience";
import { Goals } from "@/components/home/Goals";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Reviews } from "@/components/home/Reviews";
import { Manifesto } from "@/components/home/Manifesto";

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceMarquee />
      <Experience />
      <Goals />
      <HowItWorks />
      <Reviews />
      <Manifesto />
    </>
  );
}
