import { LinkButton } from "@/components/federation/primitives";
import { Container } from "@/components/federation/primitives";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="hero-panel overflow-hidden rounded-[2.5rem] border border-[rgba(26,34,51,0.08)] px-6 py-10 text-center shadow-[0_38px_80px_rgba(26,34,51,0.08)] sm:px-8 sm:py-14">
          <p className="font-label text-[0.72rem] uppercase tracking-[0.28em] text-secondary">Page not found</p>
          <h1 className="mt-6 font-headline text-[3.2rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
            This route is not part of the current federation map.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Use the chapter directory, newsroom, or join flow to move back into the active product
            surface.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <LinkButton href="/">Go Home</LinkButton>
            <LinkButton href="/chapters" variant="secondary">
              Browse Chapters
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
