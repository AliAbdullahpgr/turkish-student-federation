import { ChaptersExplorer } from "@/components/federation/chapters-explorer";
import { CTASection } from "@/components/federation/sections";
import { chapters } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Chapters",
  description: "Explore Turkish Student Federation chapters across Türkiye and diaspora Europe.",
  path: "/chapters",
});

export default function ChaptersPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.78fr)] lg:items-end">
            <div>
              <Badge>Chapter directory</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                Every chapter keeps its own city character.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                Some chapters are intense and public-facing. Others are smaller, slower, and better
                for settling in. The federation works when students can choose a local rhythm rather
                than a generic brand.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Current map
              </p>
              <p className="mt-4 font-headline text-5xl font-semibold tracking-[-0.05em] text-foreground">
                {chapters.length}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted">
                Featured chapter surfaces in this release across Türkiye and diaspora Europe.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Explore"
            title="Search by city, region, or chapter style."
            description="The chapter directory is built to help students compare pace, atmosphere, and the kinds of student pathways each city supports best."
          />
          <div className="mt-10">
            <ChaptersExplorer chapters={chapters} />
          </div>
        </Container>
      </section>

      <CTASection
        description="If your city is not listed yet, you can still join through the emerging chapter route and build with federation support."
        eyebrow="Emerging chapters"
        primary={{ href: "/join", label: "Start An Emerging Chapter" }}
        secondary={{ href: "/contact", label: "Talk To The Federation" }}
        title="A missing city is not a dead end. It may be the start of the next chapter."
      />
    </>
  );
}
