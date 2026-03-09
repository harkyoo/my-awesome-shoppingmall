import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { BrandStorySection } from "@/components/brand-story-section";
import { CollectionSection } from "@/components/collection-section";
import { ValuesSection } from "@/components/values-section";
import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <BrandStorySection />
      <CollectionSection />
      <ValuesSection />
      <CtaSection />
      <Footer />
    </main>
  );
}
