import type { ReactNode } from "react";
import { Container, Eyebrow } from "./primitives";

export function PageHero({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
      <Container className="relative">
        {eyebrow ? <Eyebrow className="text-copper">{eyebrow}</Eyebrow> : null}
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">{description}</p>
        ) : null}
      </Container>
    </section>
  );
}

export function PageSection({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={`py-16 sm:py-24 ${className || ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={`prose prose-lg max-w-none prose-headings:font-display prose-headings:tracking-tight prose-p:text-muted prose-strong:text-foreground ${className || ""}`}>
      {children}
    </div>
  );
}
