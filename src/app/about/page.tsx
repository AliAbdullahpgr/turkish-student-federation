import { CTASection, ValuesGrid } from "@/components/federation/sections";
import { brand, federationValues, historyTimeline } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "About",
  description: "Learn how the Turkish Student Federation works across chapters, culture, leadership, and student belonging.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(18rem,0.8fr)] lg:items-end">
            <div>
              <Badge>About the federation</Badge>
              <h1 className="mt-5 font-headline text-[3.1rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.4rem]">
                {brand.name} is a chapter network before it is a brand.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                The federation exists to help Turkish students find belonging, confidence, and a
                route into visible responsibility. It does that through local chapters that keep
                their own character while still sharing one operating discipline.
              </p>
            </div>
            <Panel className="px-6 py-6" strong>
              <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                Core federation promise
              </p>
              <p className="mt-4 font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                Local warmth, shared standards, and a public platform that reflects both.
              </p>
            </Panel>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Principles"
            title="Four working ideas shape every chapter and program."
            description="TSF is not trying to feel like a generic youth brand or a cold institution. It is trying to feel credible, generous, and unmistakably student-led."
          />
          <div className="mt-10">
            <ValuesGrid items={federationValues} />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="History"
            title="The federation grew by linking real chapter habits."
            description="What began as cross-campus coordination became a national and diaspora network because students kept finding value in shared discipline."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {historyTimeline.map((item) => (
              <Panel key={item.year} className="px-6 py-6" strong>
                <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                  {item.year}
                </p>
                <h2 className="mt-4 font-headline text-3xl font-semibold tracking-[-0.04em] text-foreground">
                  {item.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        description="If the federation model fits the way you want student life to work, the next step is local: find your chapter or start a new one."
        eyebrow="Next step"
        primary={{ href: "/chapters", label: "Find Your Chapter" }}
        secondary={{ href: "/join", label: "Join TSF" }}
        title="The best way to understand TSF is to enter a chapter room."
      />
    </>
  );
}
