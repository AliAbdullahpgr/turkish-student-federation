import { brand, team, aboutText } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";

export default function HakkimizdaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Pakistan Türk Öğrenci Birliği</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Biz Kimiz?
          </h1>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-surface">
        <Container>
          <div className="mx-auto max-w-3xl">
            <div className="space-y-6">
              {aboutText.map((paragraph, i) => (
                <p key={i} className="text-lg leading-8 text-muted">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-16 rounded-[1.5rem] bg-foreground p-8 sm:p-12">
              <Eyebrow className="text-copper">Proje Ekibi</Eyebrow>
              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {team.map((member) => (
                  <div key={member.name} className="flex items-center gap-4 rounded-[1.2rem] bg-white/5 p-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-white">{member.name}</p>
                      <p className="text-sm text-white/60">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-sm uppercase tracking-[0.2em] text-muted">İslamabad, 2026</p>
              <p className="mt-2 font-display text-xl font-semibold text-foreground">{brand.name}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
