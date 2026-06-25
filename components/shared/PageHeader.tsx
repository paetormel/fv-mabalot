import { Container } from "@/components/shared/Container";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-surface">
      <Container className="py-14 lg:py-20">
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
            {eyebrow}
          </p>
        )}

        <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-text sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}
