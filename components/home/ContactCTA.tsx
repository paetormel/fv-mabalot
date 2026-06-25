"use client";

import { MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { FadeIn } from "@/components/shared/FadeIn";
import { CONTACT } from "@/lib/business";

export function ContactCTA() {
  const [primaryPhone, secondaryPhone] = CONTACT.phones;

  return (
    <section
      className="bg-bg py-20 lg:py-28"
      aria-labelledby="contact-cta-heading"
    >
      <Container>
        <FadeIn>
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] border border-border bg-text px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-40"
              aria-hidden="true"
            >
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-white/5 blur-2xl" />
            </div>

            <div className="relative mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent-border">
                Get in touch
              </p>

              <h2
                id="contact-cta-heading"
                className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Need fresh eggs, balot, or cooking oil?
              </h2>

              <p className="mt-4 text-base leading-relaxed text-stone-300 sm:text-lg">
                Contact us for product inquiries, current pricing, and delivery
                in Bantay, Ilocos Sur. We respond quickly during business hours.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <a
                  href={primaryPhone.href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] bg-white px-6 text-sm font-medium text-text transition-colors duration-200 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-text"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {primaryPhone.display}
                </a>

                <a
                  href={secondaryPhone.href}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-stone-500 bg-transparent px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-stone-400 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-text"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {secondaryPhone.display}
                </a>

                <a
                  href={CONTACT.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-md)] border border-stone-500 bg-transparent px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-stone-400 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 focus-visible:ring-offset-2 focus-visible:ring-offset-text"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
