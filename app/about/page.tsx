import { BadgeCheck, Egg, Truck } from "lucide-react";

import { ContactCTA } from "@/components/home/ContactCTA";
import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About FV-Mabalot — Local Egg Supplier in Bantay, Ilocos Sur",
  description:
    "Learn about FV-Mabalot, a trusted supplier of white eggs, red eggs, pugo, balot, and cooking oil serving Bantay, Ilocos Sur and nearby communities.",
  path: "/about",
  keywords: [
    "FV-Mabalot about",
    "egg supplier Bantay",
    "local egg business Ilocos Sur",
    "Francis Mabalot",
  ],
});

const values = [
  {
    icon: Egg,
    title: "Freshness first",
    description:
      "We prioritize daily sourcing and delivery so every tray meets the standard our customers expect.",
  },
  {
    icon: Truck,
    title: "Dependable service",
    description:
      "Consistent schedules and clear communication — because your business runs on reliability.",
  },
  {
    icon: BadgeCheck,
    title: "Community trust",
    description:
      "Built on long-term relationships with households, stores, bakeries, and restaurants in the area.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <PageHeader
          eyebrow="About us"
          title="A local supplier you can rely on"
          description="FV-Mabalot serves Bantay, Ilocos Sur with fresh eggs, pugo, balot, and cooking oil — supporting homes and food businesses with dependable supply."
        />

        <section className="py-16 lg:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-text">
                  Our story
                </h2>
                <div className="mt-4 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                  <p>
                    What started as a small operation supplying nearby households
                    has grown into a trusted partner for local food businesses.
                    We understand that freshness and consistency are not
                    optional — they are the foundation of every order we fulfill.
                  </p>
                  <p>
                    Today, FV-Mabalot serves bakeries, restaurants, sari-sari
                    stores, and families in Bantay and nearby areas — from white
                    and red eggs to pugo, balot, and cooking oil.
                  </p>
                </div>
              </div>

              <div className="grid gap-5">
                {values.map((value) => {
                  const Icon = value.icon;

                  return (
                    <article
                      key={value.title}
                      className="flex gap-4 rounded-[var(--radius-xl)] border border-border bg-surface p-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-accent-subtle text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text">
                          {value.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                          {value.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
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
