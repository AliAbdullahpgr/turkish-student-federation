import { visaText, embassyText, equivalenceText, graduationText, licenseText } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { FileText, Building2, GraduationCap, Car } from "lucide-react";

function Section({ icon: Icon, eyebrow, title, paragraphs }: { icon: React.ElementType; eyebrow: string; title: string; paragraphs: string[] }) {
  return (
    <div className="py-16 sm:py-20">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Icon size={18} />
        </div>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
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

export default function IslemPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Resmi İşlemler</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Öğrenci Resmi İşlemleri
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Vize, denklik, elçilik işlemleri ve ehliyet süreçleri hakkında detaylı bilgiler.
          </p>
        </Container>
      </section>

      <section className="bg-surface">
        <Container>
          <Section icon={FileText} eyebrow="Vize" title="Vize ve Pasaport" paragraphs={visaText} />
          <div className="h-px bg-outline-variant/30" />
          <Section icon={Building2} eyebrow="Elçilik" title="Elçiliğe Adres Beyanı" paragraphs={embassyText} />
          <div className="h-px bg-outline-variant/30" />
          <Section icon={GraduationCap} eyebrow="Denklik" title="Denklik İşlemleri / Üniversite Kayıt" paragraphs={equivalenceText} />
          <div className="h-px bg-outline-variant/30" />
          <Section icon={GraduationCap} eyebrow="Mezuniyet" title="Denklik İşlemleri / Mezuniyet" paragraphs={graduationText} />
          <div className="h-px bg-outline-variant/30" />
          <Section icon={Car} eyebrow="Ehliyet" title="Ehliyet" paragraphs={licenseText} />
        </Container>
      </section>
    </>
  );
}
