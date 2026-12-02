import Link from "next/link";
import { brand, navigation } from "@/lib/pakistan-guide-content";
import { Container, Eyebrow, Monogram } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-[rgba(26,34,51,0.08)] bg-foreground py-18 text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(198,138,58,0.8),transparent)]" />
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)]">
          <div>
            <div className="flex items-center gap-4">
              <Monogram className="h-14 w-14 rounded-[1.6rem]" initials={brand.shortName} soft />
              <div>
                <Eyebrow className="text-copper">Kardeşlik ve Rehberlik</Eyebrow>
                <h2 className="mt-2 font-headline text-4xl font-semibold tracking-[-0.04em] text-white">
                  {brand.name}
                </h2>
              </div>
            </div>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/74">{brand.description}</p>

            <div className="mt-8 rounded-[1.8rem] border border-white/10 bg-white/6 px-5 py-5 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-copper">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <div>
                  <p className="font-label text-[0.68rem] uppercase tracking-[0.22em] text-white/56">
                    İletişim
                  </p>
                  <p className="mt-1 text-sm text-white">consulate.islamabad@mfa.gov.tr</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-copper">
                Rehber Bölümleri
              </h3>
              <ul className="mt-4 space-y-3">
                {navigation.slice(1, 5).map((item) => (
                  <li key={item.href}>
                    <Link className="text-sm text-white/72 transition-colors hover:text-white" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-label text-[0.72rem] uppercase tracking-[0.24em] text-copper">
                Diğer
              </h3>
              <ul className="mt-4 space-y-3">
                {navigation.slice(5).map((item) => (
                  <li key={item.href}>
                    <Link className="text-sm text-white/72 transition-colors hover:text-white" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.18em] text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Pakistan Türk Öğrenci Birliği</p>
          <p>İslamabad, 2026 | Proje Ekibi</p>
        </div>
      </Container>
    </footer>
  );
}
