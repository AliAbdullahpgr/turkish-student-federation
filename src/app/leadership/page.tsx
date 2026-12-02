import { CTASection, LeaderCard } from "@/components/federation/sections";
import { leaders } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Leadership",
  description: "Meet the national and chapter leaders shaping the Turkish Student Federation.",
  path: "/leadership",
});

export default function LeadershipPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:items-end">
            <div>
              <Badge>Leadership</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                National stewards and chapter leads with visible responsibility.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                TSF leadership is presented consistently because members should be able to understand
                the federation as an institution, not just a collection of names and event photos.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Leadership standard
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Public clarity, operational care, and chapters that still feel reachable.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Current team"
            title="Leadership profiles built for trust, not decoration."
            description="These are not generic cards. Each profile shows what the person is responsible for and how that role shapes federation life."
          />
          <div className="mt-10 grid gap-6 xl:grid-cols-3">
            {leaders.map((leader) => (
              <LeaderCard key={leader.slug} leader={leader} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        description="Most students do not join through leadership. They join through a chapter, a good room, and a clear first invitation."
        eyebrow="Student path"
        primary={{ href: "/join", label: "Begin As A Member" }}
        secondary={{ href: "/chapters", label: "Find A Chapter" }}
        title="Leadership only matters if it strengthens life at chapter level."
      />
    </>
  );
}
