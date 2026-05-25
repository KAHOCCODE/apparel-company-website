import { HeroSection } from "@/components/sections/HeroSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { CareerSection } from "@/components/sections/CareerSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProductShowcase />
      <TechnologySection />
      <CareerSection />
    </main>
  );
}