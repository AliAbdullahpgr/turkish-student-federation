import { universities } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { MapPin, Mail, Sparkles } from "lucide-react";

export default function UniversitelerPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Eğitim Hayatı</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Üniversiteler
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Pakistan&apos;ın önde gelen üniversiteleri, uluslararası öğrenci ofisleri ve akademik olanaklar.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="grid gap-8">
            {universities.map((uni, index) => (
              <div
                key={uni.name}
                className="group rounded-[1.5rem] bg-surface-lowest p-8 sm:p-10 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                        {uni.name}
                      </h2>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-2 text-sm text-muted">
                        <MapPin size={14} />
                        {uni.location}
                      </div>
                      {uni.email ? (
                        <div className="flex items-center gap-2 text-sm text-muted">
                          <Mail size={14} />
                          {uni.email}
                        </div>
                      ) : null}
                    </div>
                    <p className="mt-5 text-base leading-7 text-muted">{uni.description}</p>
                    {uni.highlights ? (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {uni.highlights.map((h) => (
                          <span
                            key={h}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary"
                          >
                            <Sparkles size={12} />
                            {h}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
