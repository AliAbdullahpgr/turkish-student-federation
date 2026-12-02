import { languageCourses } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { Languages } from "lucide-react";

export default function DilKurslariPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Dil Eğitimi</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Dil Kursları
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            İngilizce, Urduca ve diğer yerel dillerde eğitim veren kurs ve programlar.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {languageCourses.map((course) => (
              <div
                key={course.name}
                className="group flex flex-col rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Languages size={20} />
                </div>
                <h2 className="mt-6 font-display text-xl font-semibold text-foreground">{course.name}</h2>
                <p className="mt-2 text-sm font-medium text-primary">{course.languages}</p>
                <p className="mt-4 text-base leading-7 text-muted">{course.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
