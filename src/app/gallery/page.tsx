import { GalleryWall } from "@/components/federation/gallery-wall";
import { CTASection } from "@/components/federation/sections";
import { galleryItems } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Gallery",
  description: "Browse chapter life, service work, events, and cultural scenes from the Turkish Student Federation.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.8fr)] lg:items-end">
            <div>
              <Badge>Gallery</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                Visual proof that federation life is more than a landing page promise.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                The gallery is tied to chapters, events, service, and culture so it works as
                evidence of activity rather than detached decoration.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Use the filters
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Browse by chapter life, event culture, service work, or Turkish social texture.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Browse the archive"
            title="One visual surface for multiple federation moods."
            description="The gallery moves from chapter rooms to public events to service logistics without losing the federation’s visual identity."
          />
          <div className="mt-10">
            <GalleryWall items={galleryItems} />
          </div>
        </Container>
      </section>

      <CTASection
        description="If the gallery feels convincing, the next step is not another photo. It is entering the chapter life that produced it."
        eyebrow="See it, then join it"
        primary={{ href: "/join", label: "Join TSF" }}
        secondary={{ href: "/chapters", label: "Find A Chapter" }}
        title="A good gallery should make the next action obvious."
      />
    </>
  );
}
