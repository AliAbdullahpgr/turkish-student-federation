import { ContactForm } from "@/components/federation/forms";
import { CTASection } from "@/components/federation/sections";
import { contactChannels } from "@/lib/federation-content";
import { buildMetadata } from "@/lib/federation-metadata";
import { Badge, ContactIcon, Container, Panel } from "@/components/federation/primitives";

export const metadata = buildMetadata({
  title: "Contact",
  description: "Contact the Turkish Student Federation for membership, press, partnerships, or general federation inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.94fr)_minmax(22rem,0.9fr)] lg:items-start">
            <div>
              <Badge>Contact</Badge>
              <h1 className="mt-5 font-headline text-[3.2rem] font-semibold leading-[0.94] tracking-[-0.05em] text-foreground sm:text-[4.6rem]">
                Student membership, chapter partnerships, press, and the federation desk.
              </h1>
              <p className="mt-6 max-w-3xl text-base leading-8 text-muted sm:text-lg">
                Contact should feel routed, not generic. This page is structured around the actual
                kinds of requests a federation receives so students and partners know where to start.
              </p>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {contactChannels.map((channel) => (
                  <Panel key={channel.title} className="px-5 py-5" strong>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <ContactIcon name={channel.icon} />
                    </span>
                    <h2 className="mt-4 font-headline text-3xl font-semibold tracking-[-0.04em] text-foreground">
                      {channel.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-muted">{channel.description}</p>
                    <p className="mt-4 font-label text-[0.72rem] uppercase tracking-[0.22em] text-secondary">
                      {channel.detail}
                    </p>
                  </Panel>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </Container>
      </section>

      <CTASection
        description="If the best next step is local chapter life, start there. If you need a formal federation desk, use the routed contact form."
        eyebrow="Still deciding?"
        primary={{ href: "/join", label: "Join The Federation" }}
        secondary={{ href: "/chapters", label: "Browse Chapters" }}
        title="Most contact journeys resolve better when the next chapter room is clear."
      />
    </>
  );
}
