import { HeroSection } from "@/components/sections/HeroSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { CareerSection } from "@/components/sections/CareerSection";
import { getFeaturedProducts } from "@/services/productService";
import { getFeaturedJobPosts } from "@/services/careerService";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [featuredProducts, featuredJobs] = await Promise.all([
    getFeaturedProducts(),
    getFeaturedJobPosts(),
  ]);

  return (
    <main>
      <HeroSection />
      <ProductShowcase products={featuredProducts} />
      <TechnologySection />
      <CareerSection jobs={featuredJobs} />
    </main>
  );
}