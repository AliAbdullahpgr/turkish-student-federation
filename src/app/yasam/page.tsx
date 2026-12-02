import { accommodationOptions, transportText, communicationText, currencyText, emergencyNumbers, embassyContact } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow } from "@/components/federation/primitives";
import { Home, Bus, Smartphone, Banknote, Phone, Mail } from "lucide-react";

export default function YasamPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-foreground py-24 sm:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,54,35,0.4),transparent_60%)]" />
        <Container className="relative">
          <Eyebrow className="text-copper">Temel Gereksinimler</Eyebrow>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Öğrenci Yaşamı
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/72">
            Konaklama, ulaşım, iletişim, para birimi ve acil durum bilgileri.
          </p>
        </Container>
      </section>

      <section className="bg-surface">
        <Container>
          <div className="py-16 sm:py-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Home size={18} />
              </div>
              <Eyebrow>Konaklama</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Konaklama Seçenekleri
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {accommodationOptions.map((opt) => (
                <div key={opt.title} className="rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                  <h3 className="font-display text-xl font-semibold text-foreground">{opt.title}</h3>
                  <p className="mt-3 text-base leading-7 text-muted">{opt.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-outline-variant/30" />

          <div className="py-16 sm:py-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Bus size={18} />
              </div>
              <Eyebrow>Ulaşım</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Şehir İçi Ulaşım
            </h2>
            <div className="mt-8 space-y-5">
              {transportText.map((p, i) => (
                <p key={i} className="text-lg leading-8 text-muted">{p}</p>
              ))}
            </div>
          </div>

          <div className="h-px bg-outline-variant/30" />

          <div className="py-16 sm:py-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Smartphone size={18} />
              </div>
              <Eyebrow>İletişim</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Telefon ve İnternet
            </h2>
            <div className="mt-8 space-y-5">
              {communicationText.map((p, i) => (
                <p key={i} className="text-lg leading-8 text-muted">{p}</p>
              ))}
            </div>
          </div>

          <div className="h-px bg-outline-variant/30" />

          <div className="py-16 sm:py-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Banknote size={18} />
              </div>
              <Eyebrow>Para Birimi</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              TL, Rupi ve Döviz
            </h2>
            <div className="mt-8 space-y-5">
              {currencyText.map((p, i) => (
                <p key={i} className="text-lg leading-8 text-muted">{p}</p>
              ))}
            </div>
          </div>

          <div className="h-px bg-outline-variant/30" />

          <div className="py-16 sm:py-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Phone size={18} />
              </div>
              <Eyebrow>Acil Durum</Eyebrow>
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Acil Numaralar ve E-postalar
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {emergencyNumbers.map((item) => (
                <div key={item.number} className="rounded-[1.5rem] bg-foreground p-8 text-white">
                  <p className="font-label text-xs uppercase tracking-[0.2em] text-copper">{item.title}</p>
                  <p className="mt-3 font-display text-4xl font-bold">{item.number}</p>
                  <p className="mt-3 text-sm leading-6 text-white/72">{item.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-start gap-4 rounded-[1.5rem] bg-surface-lowest p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Mail size={18} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground">{embassyContact.title}</h3>
                <p className="mt-2 text-base leading-7 text-muted">{embassyContact.description}</p>
                <p className="mt-2 text-sm font-medium text-primary">{embassyContact.email}</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
