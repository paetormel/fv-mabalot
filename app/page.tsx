import type { Metadata } from "next";

import { ContactCTA } from "@/components/home/ContactCTA";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { HomeFaqJsonLd } from "@/components/seo/HomeFaqJsonLd";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title:
    "FV-Mabalot | Egg Supplier in Bantay, Ilocos Sur — White Eggs, Balot, Pugo",
  description:
    "Order fresh white eggs, red eggs, pugo, balot, and cooking oil from FV-Mabalot in Sitio Paa, Taleb, Bantay, Ilocos Sur. Call 0906 355 1752 or 0906 306 8210.",
  path: "/",
  keywords: [
    "FV-Mabalot",
    "egg supplier Bantay Ilocos Sur",
    "itlog supplier Bantay",
    "balot supplier Ilocos Sur",
    "pugo eggs Bantay",
    "fresh eggs Taleb Bantay",
    "cooking oil Bantay",
  ],
});

export default function HomePage() {
  return (
    <>
      <HomeFaqJsonLd />
      <Navbar />

      <main id="main-content">
        <HeroSection />
        <FeaturedProducts />
        <WhyChooseUs />
        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}
