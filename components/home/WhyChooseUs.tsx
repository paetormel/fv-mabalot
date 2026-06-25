"use client";

import {
  BadgeCheck,
  Egg,
  HandCoins,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { fadeUpItemFast, staggerContainerFast } from "@/lib/motion";

const features: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Fresh daily supply",
    description:
      "Eggs are sourced and delivered daily so your stock stays fresh and ready to use.",
    icon: Egg,
  },
  {
    title: "Reliable delivery",
    description:
      "Consistent schedules for homes, bakeries, and restaurants — no surprise delays.",
    icon: Truck,
  },
  {
    title: "Competitive pricing",
    description:
      "Fair rates on eggs, balot, pugo, and cooking oil — contact us for the latest prices.",
    icon: HandCoins,
  },
  {
    title: "Trusted supplier",
    description:
      "Serving local communities, stores, and food businesses with dependable service.",
    icon: BadgeCheck,
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="border-y border-border bg-surface-muted py-20 lg:py-28"
      aria-labelledby="why-choose-us-heading"
    >
      <Container>
        <FadeIn>
          <SectionTitle
            eyebrow="Why choose us"
            title="Built on consistency, not promises"
            description="We focus on what matters most — fresh supply, fair pricing, and delivery you can plan around."
            align="center"
          />
        </FadeIn>

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.article
                key={feature.title}
                variants={fadeUpItemFast}
                className="rounded-[var(--radius-xl)] border border-border bg-surface p-6"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-accent-subtle text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="text-base font-semibold text-text">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
