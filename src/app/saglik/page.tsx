import { hospitals, healthTips } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { MapPin, HeartPulse, ShieldCheck } from "lucide-react";

export default function SaglikPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Sağlık</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Sağlık ve Hastaneler
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Önemli hastaneler, sağlık önlemleri ve beslenme konusunda dikkat edilmesi gerekenler.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <HeartPulse size={18} />
            </div>
            <Eyebrow>Hastaneler</Eyebrow>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Önemli Sağlık Merkezleri
          </h2>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {hospitals.map((hospital) => (
              <div
                key={hospital.name}
                className="rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <h3 className="font-display text-xl font-semibold text-foreground">{hospital.name}</h3>
                <div className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <MapPin size={14} />
                  {hospital.location}
                </div>
                <p className="mt-4 text-base leading-7 text-muted">{hospital.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-20 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ShieldCheck size={18} />
            </div>
            <Eyebrow>Sağlık Önerileri</Eyebrow>
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Sağlık ve Beslenme Konusunda Dikkat Edilmesi Gerekenler
          </h2>

          <div className="mt-10 grid gap-4">
            {healthTips.map((tip, i) => (
              <div
                key={i}
                className="flex items-start gap-4 rounded-[1.2rem] bg-surface-lowest p-6 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
              >
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="text-base leading-7 text-muted">{tip}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
