import { CTASection, ProgramCard } from "@/components/federation/sections";
import { programs } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Programs",
  description: "Explore leadership, mentoring, culture, career, and service programs across the Turkish Student Federation.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.78fr)] lg:items-end">
            <div>
              <Badge>Programs</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                Programs that shape how members move through chapter life.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                TSF programs are practical. They help first-year students settle, volunteers step
                into responsibility, and chapters create a public culture that is warm, serious, and
                repeatable.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Operating principle
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Every program should leave students more capable than when they entered.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Program library"
            title="Five flagship formats anchor the federation calendar."
            description="These programs are intentionally different in tone and function, but they are designed to reinforce one another rather than compete for attention."
          />
          <div className="mt-10 grid gap-6 xl:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        description="Apply through the join flow and a chapter lead can match you with the right starting point for your city and pace."
        eyebrow="Program access"
        primary={{ href: "/join", label: "Join And Pick A Track" }}
        secondary={{ href: "/chapters", label: "See Local Chapters" }}
        title="Most members do not need more options. They need the right first format."
      />
    </>
  );
}
