import Link from "next/link";
import { brand, guideSections, heroStats } from "@/lib/pakistan-guide-content";
import { Container, LinkButton, Eyebrow } from "@/components/federation/primitives";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section className="relative w-full min-h-[92vh] flex flex-col justify-center bg-foreground overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,54,35,0.5),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(198,138,58,0.15),transparent_50%)]" />
        <Container className="relative z-10 w-full pt-24 pb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-widest text-white mb-8 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-on-primary-fixed" /> Pakistan Türk Öğrenci Birliği
          </div>

          <h1 className="max-w-5xl font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.02em] text-white">
            Pakistan&apos;da Eğitim <br />
            Hayatınız İçin <br /> <span className="text-on-primary-fixed">Kapsamlı Rehber.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/72">
            {brand.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href="/pakistan" className="!bg-secondary !text-white hover:!bg-primary px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase border-none !shadow-none">
              Rehberi Keşfet
            </LinkButton>
            <LinkButton href="/hakkimizda" className="!bg-transparent border border-white/30 !text-white hover:!bg-white/[0.08] hover:!text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-none">
              Biz Kimiz?
            </LinkButton>
          </div>

          <div className="mt-20 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/20 pl-6">
                <p className="font-display text-3xl font-bold text-white sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 bg-surface">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>Rehber Bölümleri</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Pakistan&apos;da Öğrenci Olmak
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted">
              Resmi işlemlerden günlük yaşama, üniversitelerden sağlığa kadar ihtiyacınız olan her bilgi tek çatı altında.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guideSections.map((section) => (
              <Link
                key={section.id}
                href={section.href}
                className="group relative flex flex-col rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-semibold text-foreground">{section.label}</h3>
                  <ArrowRight size={18} className="text-muted transition-all group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{section.description}</p>
                <div className="mt-6 h-1 w-12 rounded-full bg-primary/20 transition-all group-hover:w-20 group-hover:bg-primary" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 bg-primary text-white">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="text-copper">Destek Ağı</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Yalnız Değilsiniz
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/72">
              Pakistan Türk Öğrenci Birliği olarak, burada bulunduğunuz süre boyunca yanınızda olmaya, her adımda destek vermeye devam etmeye çalışacağız.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <LinkButton href="/yasam" className="!bg-white !text-primary hover:!bg-white/90 px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase border-none !shadow-none">
                Yaşam Rehberi
              </LinkButton>
              <LinkButton href="/universiteler" className="!bg-transparent border border-white/30 !text-white hover:!bg-white/[0.08] hover:!text-white px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase shadow-none">
                Üniversiteler
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
