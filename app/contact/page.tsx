import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/shared/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { ContactMap } from "@/components/contact/ContactMap";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CONTACT } from "@/lib/business";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact FV-Mabalot — Call 0906 355 1752 | Bantay, Ilocos Sur",
  description:
    "Contact FV-Mabalot at Sitio Paa, Taleb, Bantay, Ilocos Sur. Call 0906 355 1752 or 0906 306 8210 for eggs, balot, pugo, and cooking oil orders.",
  path: "/contact",
  keywords: [
    "FV-Mabalot contact",
    "egg supplier phone Bantay",
    "09063551752",
    "09063068210",
    "Sitio Paa Taleb Bantay",
    "egg delivery Ilocos Sur",
  ],
});

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: CONTACT.phones[0].display,
    href: CONTACT.phones[0].href,
    description: "Primary contact line — call or text for orders and inquiries.",
  },
  {
    icon: Phone,
    label: "Phone (alternate)",
    value: CONTACT.phones[1].display,
    href: CONTACT.phones[1].href,
    description: "Alternate number for orders and delivery coordination.",
  },
  {
    icon: MessageCircle,
    label: "Facebook",
    value: CONTACT.facebook.label,
    href: CONTACT.facebook.url,
    description: "Send a message or follow us for updates and availability.",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        <PageHeader
          eyebrow="Contact"
          title="Let's talk about your order"
          description="Reach out for pricing, product availability, or delivery in Bantay and nearby areas."
        />

        <section className="bg-bg py-16 lg:py-24">
          <Container>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {contactMethods.map((method) => {
                const Icon = method.icon;

                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      method.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group rounded-[var(--radius-xl)] border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2"
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-accent-subtle text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
                      {method.label}
                    </p>
                    <p className="mt-2 font-semibold text-text">
                      {method.value}
                    </p>
                    <p className="mt-2 text-sm text-text-secondary">
                      {method.description}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="mt-10 grid gap-6 rounded-[var(--radius-xl)] border border-border bg-surface-muted p-6 sm:grid-cols-2 sm:p-8">
              <div className="flex gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text">Location</p>
                  <p className="mt-1 text-sm text-text-secondary">
                    {CONTACT.address.sitio}
                    <br />
                    {CONTACT.address.municipality}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-text">
                    Business hours
                  </p>
                  <p className="mt-1 text-sm text-text-secondary">
                    Monday – Saturday
                    <br />
                    6:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <ContactMap />
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
