import Image from "next/image";

import { Button } from "@/components/shared/Button";
import type { Product } from "@/lib/business";

type ProductCardProps = {
  product: Product;
  headingLevel?: "h2" | "h3";
  priceLabel?: string;
  className?: string;
};

export function ProductCard({
  product,
  headingLevel = "h3",
  priceLabel = "Contact us for current price",
  className,
}: ProductCardProps) {
  const Heading = headingLevel;

  return (
    <article
      className={[
        "group flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface transition-colors duration-200 hover:border-border-strong hover:shadow-[var(--shadow-md)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-4 top-4">
          <span className="inline-flex rounded-full border border-white/30 bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {product.tag}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <Heading
            id={`product-${product.id}`}
            className={
              headingLevel === "h2"
                ? "text-xl font-semibold text-text"
                : "text-lg font-semibold text-text"
            }
          >
            {product.name}
          </Heading>
          {product.note && (
            <span className="shrink-0 text-xs text-text-muted">{product.note}</span>
          )}
        </div>

        <p className="flex-1 text-sm leading-relaxed text-text-secondary">
          {product.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <p className="text-sm text-text-muted">{priceLabel}</p>

          <Button href="/contact" variant="secondary" size="sm">
            Inquire
          </Button>
        </div>
      </div>
    </article>
  );
}
