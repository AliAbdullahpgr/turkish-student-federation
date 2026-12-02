import { historyText, geographyText, cultureText, educationText, literatureText, societyText } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";

function Section({ eyebrow, title, paragraphs }: { eyebrow: string; title: string; paragraphs: string[] }) {
  return (
    <div className="py-16 sm:py-20">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8 space-y-5">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-lg leading-8 text-muted">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function PakistanPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Genel Bilgi</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Pakistan Hakkında
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Tarih, coğrafya, kültür, İslamî kurumlar, eğitim sistemi ve toplumsal hayat.
          </p>
        </Container>
      </section>

      <section className="bg-surface">
        <Container>
          <Section eyebrow="Tarih" title="Kısa Tarihi" paragraphs={historyText} />
          <div className="h-px bg-outline-variant/30" />
          <Section eyebrow="Coğrafya" title="Coğrafya ve İklim" paragraphs={geographyText} />
          <div className="h-px bg-outline-variant/30" />
          <Section eyebrow="Kültür" title="Kültür ve Medeniyet" paragraphs={cultureText} />
          <div className="h-px bg-outline-variant/30" />
          <Section eyebrow="Eğitim" title="Eğitim Sistemi" paragraphs={educationText} />
          <div className="h-px bg-outline-variant/30" />
          <Section eyebrow="Edebiyat" title="Edebiyat" paragraphs={literatureText} />
          <div className="h-px bg-outline-variant/30" />
          <Section eyebrow="Toplum" title="Toplumsal Hayat" paragraphs={societyText} />
        </Container>
      </section>
    </>
  );
}
