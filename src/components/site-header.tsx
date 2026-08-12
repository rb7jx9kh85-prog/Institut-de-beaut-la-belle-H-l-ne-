"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";
import { OrchidMark } from "@/components/orchid";
import { cn } from "@/lib/utils";

const liens = [
  { href: "#prestations", label: "Prestations" },
  { href: "#institut", label: "L'institut" },
  { href: "#galerie", label: "Galerie" },
  { href: "#avis", label: "Avis" },
  { href: "#rendez-vous", label: "Rendez-vous" },
];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = ouvert ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [ouvert]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        compact
          ? "bg-petale/85 border-b border-[#EFE4EE] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-4 lg:px-12">
        <Link href="/" className="group flex items-center gap-3" aria-label={site.nom}>
          <OrchidMark className="text-orchidee h-8 w-8 transition-transform duration-700 group-hover:rotate-12" />
          <span className="leading-none">
            <span className="text-prune block font-display text-xl leading-none font-medium tracking-tight">
              Belle-Hélène
            </span>
            <span className="eyebrow text-mauve mt-1 block text-[0.58rem]">
              Esthétique · Onglerie
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">
          {liens.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-aubergine/75 hover:text-orchidee relative py-1 text-[0.82rem] font-medium tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-500 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${site.telephoneE164}`}
            className="bg-orchidee text-petale hover:bg-prune hidden items-center gap-2 rounded-full px-6 py-3 text-[0.75rem] font-medium tracking-[0.16em] uppercase transition-colors duration-500 sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.75} />
            {site.telephone}
          </a>
          <button
            type="button"
            onClick={() => setOuvert((v) => !v)}
            className="text-prune border-lilas hover:bg-brume inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={ouvert}
          >
            {ouvert ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran */}
      <div
        className={cn(
          "bg-petale/98 fixed inset-0 top-[73px] z-40 backdrop-blur-xl transition-all duration-500 lg:hidden",
          ouvert
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-8 pt-10">
          {liens.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOuvert(false)}
              className="text-prune border-b border-[#EFE4EE] py-5 font-display text-3xl font-light"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {l.label}
            </a>
          ))}
          <a
            href={`tel:${site.telephoneE164}`}
            className="bg-orchidee text-petale mt-10 inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase"
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} />
            {site.telephone}
          </a>
          <p className="text-aubergine/60 mt-6 text-center text-sm">
            {site.adresse.rue} · {site.adresse.npa} {site.adresse.ville}
          </p>
        </nav>
      </div>
    </header>
  );
}
