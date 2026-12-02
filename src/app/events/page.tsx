import { EventsBoard } from "@/components/federation/events-board";
import { CTASection } from "@/components/federation/sections";
import { events } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Events",
  description: "Browse Turkish Student Federation flagship gatherings, chapter events, and recent public programs.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.78fr)] lg:items-end">
            <div>
              <Badge>Events</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                Flagship gatherings, local chapter rooms, and visible public moments.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                TSF events are designed to feel consistent in quality without becoming identical in
                tone. Some are intimate, some are public, some are operational, and all of them
                help the federation look alive in the right way.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Calendar note
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Filter by urgency, flagship weight, or recent proof of work.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Federation calendar"
            title="Browse the current event cycle."
            description="Upcoming and past events stay in one board so the federation calendar feels usable rather than ornamental."
          />
          <div className="mt-10">
            <EventsBoard events={events} />
          </div>
        </Container>
      </section>

      <CTASection
        description="The easiest way into the live event calendar is through your local chapter or a federation-wide join application."
        eyebrow="Attend"
        primary={{ href: "/join", label: "Apply Through TSF" }}
        secondary={{ href: "/chapters", label: "Find Your Chapter" }}
        title="The calendar matters most when it leads somewhere after the event ends."
      />
    </>
  );
}
