"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { PRODUCTS } from "@/lib/business";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

export function FeaturedProducts() {
  return (
    <section
      className="bg-bg py-20 lg:py-28"
      aria-labelledby="featured-products-heading"
    >
      <Container>
        <FadeIn>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Our products"
              title="What we offer"
              description="White and red eggs, pugo, balot, and cooking oil. Contact us for current pricing — rates may vary by product and order volume."
            />

            <Button
              href="/products"
              variant="ghost"
              className="hidden shrink-0 lg:inline-flex"
            >
              View all products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </FadeIn>

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {PRODUCTS.map((product) => (
            <motion.article
              key={product.id}
              variants={fadeUpItem}
              className="group flex flex-col rounded-[var(--radius-xl)] border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong hover:shadow-[var(--shadow-md)]"
            >
              <div className="mb-5 flex items-start justify-between gap-3">
                <span className="inline-flex rounded-full border border-accent-border bg-accent-subtle px-2.5 py-1 text-xs font-semibold text-accent">
                  {product.tag}
                </span>
                {product.note && (
                  <span className="text-xs text-text-muted">{product.note}</span>
                )}
              </div>

              <h3
                id={`product-${product.id}`}
                className="text-lg font-semibold text-text"
              >
                {product.name}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
                {product.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <p className="text-sm text-text-muted">
                  Contact us for current price
                </p>

                <Button href="/contact" variant="secondary" size="sm">
                  Inquire
                </Button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <FadeIn delay={0.2}>
          <div className="mt-8 text-center lg:hidden">
            <Button href="/products" variant="secondary">
              View all products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
