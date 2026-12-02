import { JoinForm } from "@/components/federation/forms";
import { CTASection } from "@/components/federation/sections";
import { faqItems, joinBenefits, joinSteps, testimonials } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, Container, Panel, SectionHeading } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Join",
  description: "Apply to join the Turkish Student Federation, find your chapter, or start an emerging local route.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(22rem,0.9fr)] lg:items-start">
            <div>
              <Badge>Join TSF</Badge>
              <h1 className="mt-5 font-headline text-[3.2rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.6rem]">
                Join a chapter that feels like it can carry you through the year.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                The join flow is built around student reality: finding your city, entering a room
                that feels legible, and knowing what the second step is before the first event has
                even ended.
              </p>

              <div className="mt-10 space-y-4">
                {joinBenefits.map((item) => (
                  <Panel key={item} className="px-5 py-5">
                    <p className="text-sm leading-7 text-foreground">{item}</p>
                  </Panel>
                ))}
              </div>
            </div>

            <JoinForm />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="A simple process with a strong handoff to local chapter life."
            description="Membership should not feel like a generic form. It should feel like a clear handoff into a real chapter rhythm."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {joinSteps.map((step, index) => (
              <Panel key={step.title} className="px-6 py-6" strong>
                <p className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-secondary">
                  Step 0{index + 1}
                </p>
                <h2 className="mt-4 font-headline text-3xl font-semibold tracking-[-0.04em] text-foreground">
                  {step.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{step.description}</p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Member voice"
            title="What students usually notice first"
            description="TSF retains members best when the welcome is clear, the room feels human, and the path into usefulness is visible."
          />
          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {testimonials.map((item) => (
              <Panel key={item.name} className="px-6 py-6" strong>
                <blockquote className="font-headline text-3xl font-semibold leading-10 tracking-[-0.04em] text-foreground">
                  “{item.quote}”
                </blockquote>
                <p className="mt-5 font-label text-[0.72rem] uppercase tracking-[0.22em] text-secondary">
                  {item.name}
                </p>
                <p className="mt-2 text-sm text-muted">{item.role}</p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions before students apply"
            description="The join flow answers the practical concerns that normally block a student from taking the first step."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {faqItems.map((item) => (
              <Panel key={item.question} className="px-6 py-6">
                <h2 className="font-headline text-3xl font-semibold tracking-[-0.04em] text-foreground">
                  {item.question}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted">{item.answer}</p>
              </Panel>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        description="If you are still unsure, contact the federation desk and we will help route you to the right city, chapter, or emerging local pathway."
        eyebrow="Need help first?"
        primary={{ href: "/contact", label: "Contact The Federation" }}
        secondary={{ href: "/chapters", label: "Review Chapters Again" }}
        title="Questions are normal. The point is to keep them from becoming inertia."
      />
    </>
  );
}
