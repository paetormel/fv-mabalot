import { ContactCTA } from "@/components/home/ContactCTA";
import { ProductsGrid } from "@/components/products/ProductsGrid";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Products — White Eggs, Red Eggs, Pugo, Balot & Cooking Oil",
  description:
    "Browse FV-Mabalot products: white eggs, red eggs, pugo, balot, and cooking oil in Bantay, Ilocos Sur. Contact us for current pricing and availability.",
  path: "/products",
  keywords: [
    "white eggs Bantay",
    "red eggs Ilocos Sur",
    "pugo eggs supplier",
    "balot supplier Bantay",
    "cooking oil Bantay",
    "egg products Ilocos Sur",
  ],
});

export default function ProductsPage() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <PageHeader
          eyebrow="Products"
          title="Our full product line"
          description="White and red eggs, pugo, balot, and cooking oil. Contact us for current pricing and availability."
        />

        <section className="bg-bg py-16 lg:py-24">
          <Container>
            <ProductsGrid />

            <div className="mt-12 rounded-[var(--radius-xl)] border border-border bg-surface-muted p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-text">
                Wholesale & recurring orders
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-secondary">
                Bakeries, restaurants, and stores with regular volume needs can
                request pricing and delivery schedules tailored to their orders.
                Contact us with your weekly or monthly requirements.
              </p>
              <div className="mt-5">
                <Button href="/contact">Request a quote</Button>
              </div>
            </div>
          </Container>
        </section>

        <ContactCTA />
      </main>

      <Footer />
    </>
  );
}
