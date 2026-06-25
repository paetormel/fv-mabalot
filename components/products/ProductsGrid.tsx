"use client";

import { motion } from "motion/react";

import { ProductCard } from "@/components/products/ProductCard";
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
        <motion.div key={product.id} variants={fadeUpItem}>
          <ProductCard
            product={product}
            headingLevel="h2"
            priceLabel="Price varies — inquire for today's rate"
            className="h-full"
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
