import { touristPlaces } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { MapPin } from "lucide-react";

const cities = ["İslamabad", "Lahor", "Karaçi", "Peşaver", "Multan", "Kuetta"];

export default function TarihiYerlerPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Keşif</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Turistik ve Tarihi Mekânlar
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Pakistan&apos;ın dört bir yanındaki tarihî ve kültürel zenginlikleri keşfedin.
          </p>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          {cities.map((city) => {
            const places = touristPlaces.filter((p) => p.city === city);
            if (places.length === 0) return null;
            return (
              <div key={city} className="mb-20 last:mb-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <MapPin size={18} />
                  </div>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                    {city}
                  </h2>
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {places.map((place) => (
                    <div
                      key={place.name}
                      className="group rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
                    >
                      <h3 className="font-display text-xl font-semibold text-foreground">{place.name}</h3>
                      <p className="mt-2 text-sm font-medium text-primary">{place.city}</p>
                      <p className="mt-4 text-base leading-7 text-muted">{place.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
