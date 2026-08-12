import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { site } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de ${site.raisonSociale}, ${site.adresse.rue}, ${site.adresse.npa} ${site.adresse.ville}.`,
  robots: { index: false, follow: true },
};

const blocs = [
  {
    titre: "Éditeur du site",
    contenu: [
      `${site.raisonSociale}`,
      `${site.adresse.rue}, ${site.adresse.npa} ${site.adresse.ville} (${site.adresse.region}), ${site.adresse.pays}`,
      `Téléphone : ${site.telephone}`,
      `IDE : ${site.ide} · Capital social : ${site.capital}`,
      `Gérante avec signature individuelle : ${site.gerante}`,
      `Inscription au registre du commerce : ${site.depuis}`,
    ],
  },
  {
    titre: "Propriété intellectuelle",
    contenu: [
      "L'ensemble des contenus de ce site — textes, illustrations vectorielles, photographies, identité graphique — est protégé. Toute reproduction, même partielle, est soumise à autorisation écrite préalable.",
    ],
  },
  {
    titre: "Données personnelles",
    contenu: [
      "Ce site ne comporte aucun formulaire de collecte et ne dépose aucun cookie de mesure d'audience. Les prises de rendez-vous se font par téléphone ou par messagerie ; les coordonnées transmises à cette occasion servent uniquement à la gestion des rendez-vous et ne sont jamais cédées à des tiers.",
      "Le plan d'accès est fourni par Google Maps : son affichage peut donner lieu à un dépôt de cookies par Google, sur lequel l'institut n'a pas de maîtrise.",
    ],
  },
  {
    titre: "Responsabilité",
    contenu: [
      "Les informations publiées (prestations, durées, horaires) sont données à titre indicatif et peuvent évoluer. Les horaires font foi tels que confirmés par téléphone lors de la prise de rendez-vous.",
    ],
  },
];

export default function MentionsLegales() {
  return (
    <>
      <main className="flex-1">
        <section className="pt-24 pb-24 lg:pt-32">
          <div className="mx-auto max-w-3xl px-6">
            <Link
              href="/"
              className="text-mauve hover:text-orchidee inline-flex items-center gap-2 text-[0.72rem] tracking-[0.18em] uppercase transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour au site
            </Link>

            <h1 className="text-prune mt-12 font-display text-[clamp(2.4rem,6vw,4rem)] leading-[1] font-light">
              Mentions légales
            </h1>
            <div className="filet mt-10" />

            <div className="mt-12 flex flex-col gap-12">
              {blocs.map((b) => (
                <section key={b.titre}>
                  <h2 className="text-prune font-display text-2xl font-normal">{b.titre}</h2>
                  <div className="text-aubergine/70 mt-4 flex flex-col gap-2 leading-relaxed">
                    {b.contenu.map((c) => (
                      <p key={c}>{c}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
