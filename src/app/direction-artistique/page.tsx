import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OrchidFlower, OrchidMark } from "@/components/orchid";
import { Reveal } from "@/components/motion-primitives";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Direction artistique",
  description:
    "Nuancier, typographies et principes de la direction artistique « L'orchidée réinventée » de l'Institut Belle-Hélène.",
  robots: { index: false, follow: false },
};

const nuancier = [
  {
    nom: "Orchidée Belle-Hélène",
    hex: "#8C3A91",
    usage: "Couleur signature — CTA, liens, prix, éléments graphiques",
    part: "10 %",
    clair: false,
  },
  {
    nom: "Prune profonde",
    hex: "#4D214F",
    usage: "Titres, footer, zones premium",
    part: "5 %",
    clair: false,
  },
  {
    nom: "Mauve orchidée",
    hex: "#B57FB2",
    usage: "Secondaire — surtitres, détails, filets",
    part: "—",
    clair: false,
  },
  {
    nom: "Lilas poudré",
    hex: "#D9BED8",
    usage: "Cartes, bordures, surfaces",
    part: "—",
    clair: true,
  },
  {
    nom: "Brume lilas",
    hex: "#F1E7F0",
    usage: "Backgrounds secondaires, sections, témoignages",
    part: "15 %",
    clair: true,
  },
  {
    nom: "Blanc pétale",
    hex: "#FCFAFB",
    usage: "Fond principal — le site doit respirer",
    part: "65 %",
    clair: true,
  },
  {
    nom: "Brun aubergine",
    hex: "#382A32",
    usage: "Texte courant",
    part: "—",
    clair: false,
  },
  {
    nom: "Rose pétale",
    hex: "#E8C6D0",
    usage: "Micro-accent, rappel de la vitrine",
    part: "—",
    clair: true,
  },
];

const principes = [
  {
    titre: "L'orchidée comme territoire",
    texte:
      "La Phalaenopsis n'est pas un ornement : c'est le motif structurant. Dessinée en vectoriel, elle est nette à toutes les tailles, se recadre librement et sort du cadre — jamais centrée sagement.",
  },
  {
    titre: "Le blanc comme luxe",
    texte:
      "Deux tiers de la surface restent vides. Les respirations généreuses, les filets d'un pixel et les alignements stricts apportent la précision suisse qui manquait à l'identité d'origine.",
  },
  {
    titre: "L'émotion en serif, l'information en sans",
    texte:
      "Cormorant Garamond porte les grands titres et les citations ; Manrope prend en charge la navigation, les horaires et les libellés. Great Vibes reste réservé à la signature « Belle-Hélène », en rappel direct de la vitrine.",
  },
  {
    titre: "Le mouvement, jamais le spectacle",
    texte:
      "Apparitions en fondu-flou à la remontée, orchidées en lévitation lente, bandeau de prestations au défilé continu. Tout est désactivé si la personne a demandé de réduire les animations.",
  },
];

export default function DirectionArtistique() {
  return (
    <>
      <main className="flex-1">
        {/* En-tête */}
        <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32">
          <div className="pointer-events-none absolute top-[-25%] right-[-12%] h-[60vw] max-h-[720px] w-[60vw] max-w-[720px]">
            <OrchidFlower className="h-full w-full animate-float" opacity={0.5} />
          </div>
          <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
            <Link
              href="/"
              className="text-mauve hover:text-orchidee inline-flex items-center gap-2 text-[0.72rem] tracking-[0.18em] uppercase transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>
            <p className="eyebrow text-mauve mt-12">Direction artistique</p>
            <h1 className="text-prune mt-6 max-w-3xl font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.95] font-light">
              L&apos;orchidée
              <span className="text-gradient-orchidee block italic">réinventée.</span>
            </h1>
            <p className="text-aubergine/70 mt-8 max-w-xl leading-relaxed">
              Botanical Swiss Beauty : une réinterprétation contemporaine de l&apos;identité
              construite depuis 2009 — orchidée, violet, blanc — traitée en typographie
              éditoriale, photographie macro et détails ultra fins. On conserve l&apos;ADN, on
              change l&apos;exécution.
            </p>
          </div>
        </section>

        {/* Nuancier */}
        <section className="py-20">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <div className="flex items-end justify-between gap-8">
              <h2 className="text-prune font-display text-[clamp(2rem,4vw,3.2rem)] font-light">
                Nuancier
              </h2>
              <p className="text-aubergine/55 max-w-xs text-right text-[0.8rem] leading-relaxed">
                Huit couleurs, mais jamais plus de trois ou quatre à l&apos;écran simultanément.
              </p>
            </div>
            <div className="filet mt-10" />

            <div className="mt-12 grid gap-px bg-[#EFE4EE] sm:grid-cols-2 lg:grid-cols-4">
              {nuancier.map((c, i) => (
                <Reveal key={c.hex} delay={0.04 * i}>
                  <article className="bg-petale flex h-full flex-col">
                    <div
                      className="flex h-44 items-end justify-between p-5"
                      style={{
                        backgroundColor: c.hex,
                        color: c.clair ? "#382A32" : "#FCFAFB",
                      }}
                    >
                      <span className="font-mono text-[0.78rem] tracking-wider">{c.hex}</span>
                      {c.part !== "—" ? (
                        <span className="text-[0.7rem] tracking-[0.16em] uppercase opacity-80">
                          {c.part}
                        </span>
                      ) : null}
                    </div>
                    <div className="p-6">
                      <h3 className="text-prune font-display text-xl font-normal">{c.nom}</h3>
                      <p className="text-aubergine/60 mt-2 text-[0.82rem] leading-relaxed">
                        {c.usage}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {/* Dégradés */}
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <Reveal>
                <div>
                  <p className="eyebrow text-mauve mb-4">Dégradé signature</p>
                  <div className="gradient-signature h-28" />
                  <p className="text-aubergine/55 mt-3 font-mono text-[0.72rem]">
                    #4D214F → #8C3A91 → #B57FB2
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div>
                  <p className="eyebrow text-mauve mb-4">Voile clair</p>
                  <div className="gradient-voile border-lilas/40 h-28 border" />
                  <p className="text-aubergine/55 mt-3 font-mono text-[0.72rem]">
                    #FCFAFB → #F1E7F0 → #E8D9E7
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Typographies */}
        <section className="bg-brume/60 py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <h2 className="text-prune font-display text-[clamp(2rem,4vw,3.2rem)] font-light">
              Typographies
            </h2>
            <div className="filet mt-10" />

            <div className="mt-12 grid gap-px bg-[#E4D6E3] lg:grid-cols-3">
              <div className="bg-brume/60 p-9">
                <p className="eyebrow text-mauve">Titres — Cormorant Garamond</p>
                <p className="text-prune mt-6 font-display text-6xl leading-none font-light">
                  Aa
                </p>
                <p className="text-prune mt-6 font-display text-3xl leading-tight font-light italic">
                  Votre beauté, naturellement révélée.
                </p>
                <p className="text-aubergine/60 mt-6 text-[0.82rem] leading-relaxed">
                  Light et italique uniquement, interlignage serré, très grandes tailles.
                </p>
              </div>
              <div className="bg-brume/60 p-9">
                <p className="eyebrow text-mauve">Interface — Manrope</p>
                <p className="text-prune mt-6 text-6xl leading-none font-light">Aa</p>
                <div className="text-aubergine mt-6 flex flex-col gap-2 text-[0.75rem] tracking-[0.18em] uppercase">
                  <span>Réserver un soin</span>
                  <span>Découvrir les prestations</span>
                  <span>Collombey · Valais</span>
                  <span>08:30 — 18:30</span>
                </div>
                <p className="text-aubergine/60 mt-6 text-[0.82rem] leading-relaxed">
                  Capitales espacées pour les libellés, corps régulier pour les paragraphes.
                </p>
              </div>
              <div className="bg-brume/60 p-9">
                <p className="eyebrow text-mauve">Signature — Great Vibes</p>
                <p className="text-prune mt-6 font-signature text-5xl leading-tight">
                  Belle-Hélène
                </p>
                <p className="text-aubergine/60 mt-8 text-[0.82rem] leading-relaxed">
                  Rappel direct de la calligraphie de la vitrine. Réservée au nom de
                  l&apos;institut — jamais pour un paragraphe, jamais pour un titre de section.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Principes */}
        <section className="py-24">
          <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
            <h2 className="text-prune font-display text-[clamp(2rem,4vw,3.2rem)] font-light">
              Principes
            </h2>
            <div className="filet mt-10" />
            <div className="mt-12 grid gap-px bg-[#EFE4EE] md:grid-cols-2">
              {principes.map((p, i) => (
                <Reveal key={p.titre} delay={0.05 * i}>
                  <article className="bg-petale h-full p-9 lg:p-11">
                    <OrchidMark className="text-lilas h-8 w-8" />
                    <h3 className="text-prune mt-6 font-display text-2xl font-normal">
                      {p.titre}
                    </h3>
                    <p className="text-aubergine/65 mt-3 leading-relaxed">{p.texte}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
