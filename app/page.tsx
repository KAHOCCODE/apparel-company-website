import { HeroSection } from "@/components/sections/HeroSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { CareerSection } from "@/components/sections/CareerSection";
import { getFeaturedProducts } from "@/services/productService";

export const dynamic = "force-dynamic";

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  return (
    <main>
      <HeroSection />
      <ProductShowcase products={featuredProducts} />
      <TechnologySection />
      <CareerSection />
    </main>
  );
}