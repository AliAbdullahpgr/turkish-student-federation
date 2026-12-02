"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { brand, navigation } from "@/lib/pakistan-guide-content";
import { cx, LinkButton, Monogram } from "./primitives";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-[rgba(255,255,255,0.12)] bg-foreground text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-[0.72rem] sm:px-6 lg:px-8">
          <p className="max-w-3xl text-white/78">Pakistan Türk Öğrenci Birliği | İslamabad, 2026</p>
          <Link className="font-label text-[0.68rem] uppercase tracking-[0.22em] text-copper" href="/hakkimizda">
            Biz Kimiz?
          </Link>
        </div>
      </div>

      <div className="border-b border-[rgba(26,34,51,0.08)] bg-[rgba(245,235,221,0.82)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6 lg:px-8">
          <Link className="flex items-center gap-3" href="/" onClick={() => setMenuOpen(false)}>
            <Monogram className="h-12 w-12 rounded-[1.35rem]" initials={brand.shortName} />
            <div>
              <p className="font-headline text-2xl font-semibold tracking-[-0.04em] text-foreground">
                {brand.name}
              </p>
              <p className="font-label text-[0.68rem] uppercase tracking-[0.24em] text-muted">
                Rehber, kültür, kardeşlik
              </p>
            </div>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                className={cx(
                  "rounded-full px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.2em] transition-colors",
                  isActive(pathname, item.href)
                    ? "bg-white text-primary shadow-[0_14px_28px_rgba(26,34,51,0.08)]"
                    : "text-foreground/78 hover:text-foreground",
                )}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <LinkButton href="/islem" variant="secondary">
              İşlemler
            </LinkButton>
            <LinkButton href="/yasam">Yaşam Rehberi</LinkButton>
          </div>

          <button
            aria-controls="mobile-nav"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(26,34,51,0.1)] bg-white/60 text-foreground xl:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            type="button"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <div
          className={cx(
            "overflow-hidden border-t border-[rgba(26,34,51,0.08)] transition-[max-height,opacity] duration-300 xl:hidden",
            menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
          )}
          id="mobile-nav"
        >
          <div className="mx-auto max-w-7xl px-5 py-4 sm:px-6 lg:px-8">
            <nav aria-label="Mobile primary" className="flex flex-col gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  className={cx(
                    "rounded-[1.2rem] px-4 py-3 font-label text-xs font-semibold uppercase tracking-[0.2em]",
                    isActive(pathname, item.href) ? "bg-white text-primary" : "text-foreground/78",
                  )}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <LinkButton className="justify-center" href="/islem" variant="secondary">
                  İşlemler
                </LinkButton>
                <LinkButton className="justify-center" href="/yasam">
                  Yaşam Rehberi
                </LinkButton>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
