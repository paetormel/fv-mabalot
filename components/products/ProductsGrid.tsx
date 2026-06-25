"use client";

import { motion } from "motion/react";

import { Button } from "@/components/shared/Button";
import { PRODUCTS } from "@/lib/business";
import { fadeUpItem, staggerContainer } from "@/lib/motion";

export function ProductsGrid() {
  return (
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
          className="flex flex-col rounded-[var(--radius-xl)] border border-border bg-surface p-6"
        >
          <div className="mb-5 flex items-start justify-between gap-3">
            <span className="inline-flex rounded-full border border-accent-border bg-accent-subtle px-2.5 py-1 text-xs font-semibold text-accent">
              {product.tag}
            </span>
            {product.note && (
              <span className="text-xs text-text-muted">{product.note}</span>
            )}
          </div>

          <h2 className="text-xl font-semibold text-text">{product.name}</h2>

          <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">
            {product.description}
          </p>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
            <p className="text-sm font-medium text-text-secondary">
              Price varies — inquire for today&apos;s rate
            </p>

            <Button href="/contact" variant="secondary" size="sm">
              Inquire
            </Button>
          </div>
        </motion.article>
      ))}
    </motion.div>
  );
}
