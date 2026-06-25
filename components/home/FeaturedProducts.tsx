"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";

import { ProductCard } from "@/components/products/ProductCard";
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
            <motion.div key={product.id} variants={fadeUpItem}>
              <ProductCard product={product} className="h-full" />
            </motion.div>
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
