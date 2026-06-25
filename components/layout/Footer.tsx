import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/shared/Container";
import { CONTACT } from "@/lib/business";

const footerLinks = {
  company: [
    { href: "/about", label: "About" },
    { href: "/products", label: "Products" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <Container>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-accent-subtle text-sm font-bold text-accent"
                aria-hidden="true"
              >
                FV
              </span>
              <span className="text-lg font-semibold tracking-tight text-text">
                FV-Mabalot
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
              Fresh eggs, pugo, balot, and cooking oil — serving households and
              businesses in Bantay, Ilocos Sur and nearby areas.
            </p>

            <p className="mt-3 text-sm text-text-muted">
              {CONTACT.address.full}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
              Company
            </p>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary transition-colors hover:text-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-text-muted">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              {CONTACT.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="text-sm text-text-secondary transition-colors hover:text-text"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-text-secondary transition-colors hover:text-text"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {CONTACT.facebook.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border py-6">
          <p className="text-xs text-text-muted">
            © {new Date().getFullYear()} FV-Mabalot. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
