import { CTASection, JournalCard } from "@/components/federation/sections";
import { journalEntries } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Journal",
  description: "Browse longform essays, field guides, reports, and publication work from the Turkish Student Federation.",
  path: "/journal",
});

export default function JournalPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:items-end">
            <div>
              <Badge>Journal</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                The slower, more deliberate publishing layer of TSF.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                The journal gives the federation room for essays, reports, manuals, and visual
                reflection. It holds work that should last longer than the normal news cycle.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Editorial standard
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Writing that records chapter culture instead of only announcing it.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Publication index"
            title="Reports, field guides, essays, and photo-led documentation."
            description="This first release keeps the journal as a curated landing surface rather than a full issue-by-issue archive."
          />
          <div className="mt-10 grid gap-6 xl:grid-cols-2">
            {journalEntries.map((entry) => (
              <JournalCard key={entry.title} entry={entry} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        description="Use the journal as a slower proof layer, then move into the newsroom or contact the federation for publication and press requests."
        eyebrow="Editorial next step"
        primary={{ href: "/news", label: "Open The Newsroom" }}
        secondary={{ href: "/contact", label: "Contact Editorial Desk" }}
        title="A serious student institution should know how to leave a record."
      />
    </>
  );
}
