import { ContactCTA } from "@/components/home/ContactCTA";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <>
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
