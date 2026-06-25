import Link from "next/link";

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { MobileNav } from "@/components/layout/MobileNav";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-surface/90 backdrop-blur-md">
      <Container>
        <div className="flex h-[65px] items-center justify-between">
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30 focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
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

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-[var(--radius-md)] px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-muted hover:text-text"
              >
                {link.label}
              </Link>
            ))}

            <div className="ml-3 pl-3 border-l border-border">
              <Button href="/contact" size="sm">
                Contact Us
              </Button>
            </div>
          </nav>

          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
