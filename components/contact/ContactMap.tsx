"use client";

import dynamic from "next/dynamic";

import { CONTACT } from "@/lib/business";

const LocationMap = dynamic(
  () =>
    import("@/components/contact/LocationMap").then((mod) => mod.LocationMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex h-[min(420px,60vh)] w-full items-center justify-center rounded-[var(--radius-xl)] border border-border bg-surface-muted"
        aria-hidden="true"
      >
        <p className="text-sm text-text-muted">Loading map…</p>
      </div>
    ),
  },
);

export function ContactMap() {
  const { lat, lng } = CONTACT.coordinates;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  return (
    <section aria-labelledby="location-map-heading">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            Find us
          </p>
          <h2
            id="location-map-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-text"
          >
            Our location
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            {CONTACT.address.full}
          </p>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface px-4 text-sm font-medium text-text transition-colors hover:border-border-strong hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2"
        >
          Get directions
        </a>
      </div>

      <div className="h-[min(420px,60vh)] overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-[var(--shadow-sm)]">
        <LocationMap />
      </div>
    </section>
  );
}
