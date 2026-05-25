import { HeroSection } from "@/components/sections/HeroSection";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { CareerSection } from "@/components/sections/CareerSection";
import { getFeaturedProducts } from "@/services/productService";
import { getFeaturedJobPosts } from "@/services/careerService";
import { getCompanyProfile } from "@/services/companyService";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [company, featuredProducts, featuredJobs] = await Promise.all([
    getCompanyProfile(),
    getFeaturedProducts(),
    getFeaturedJobPosts(),
  ]);

  return (
    <main>
      <HeroSection company={company} />
      <ProductShowcase products={featuredProducts} />
      <TechnologySection />
      <CareerSection jobs={featuredJobs} />
    </main>
  );
}