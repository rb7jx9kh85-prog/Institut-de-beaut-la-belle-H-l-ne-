import Link from "next/link";
import { Phone } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";
import { OrchidMark } from "@/components/orchid";

export function Carte() {
  const requete = encodeURIComponent(
    `${site.adresse.rue}, ${site.adresse.npa} ${site.adresse.ville}, Suisse`,
  );
  return (
    <section
      aria-label="Plan d'accès"
      className="gradient-voile relative h-[46vh] max-h-[520px] min-h-[300px]"
    >
      {/* Fond de repli : si la carte ne se charge pas, la zone reste dans la DA. */}
      <div className="absolute inset-0 flex items-center justify-center">
        <p className="text-prune/70 font-display text-2xl italic">
          {site.adresse.rue} · {site.adresse.npa} {site.adresse.ville}
        </p>
      </div>
      <iframe
        title={`Plan d'accès à l'${site.nom}`}
        src={`https://maps.google.com/maps?q=${requete}&hl=fr&z=16&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full grayscale-[0.35] contrast-[1.02] sepia-[0.12]"
      />
      <div className="from-petale pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b to-transparent" />
      <a
        href={site.liens.maps}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-petale text-prune hover:bg-orchidee hover:text-petale absolute right-6 bottom-6 z-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[0.72rem] font-medium tracking-[0.18em] uppercase shadow-[0_20px_50px_-24px_rgba(77,33,79,0.6)] transition-colors duration-500 lg:right-12"
      >
        Itinéraire
      </a>
    </section>
  );
}

export function SiteFooter() {
  const annee = new Date().getFullYear();

  return (
    <footer className="bg-prune text-petale relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-4">
              <OrchidMark className="text-lilas h-11 w-11" />
              <div>
                <p className="font-signature text-4xl leading-none">Belle-Hélène</p>
                <p className="eyebrow text-lilas/80 mt-2">Esthétique · Onglerie</p>
              </div>
            </div>
            <p className="text-petale/60 mt-8 max-w-sm text-[0.88rem] leading-relaxed">
              Institut de beauté et onglerie à Collombey, en Valais, depuis {site.depuis}. Soins
              du visage, massages, épilation, mains, pieds et regard.
            </p>
          </div>

          <div>
            <p className="eyebrow text-lilas/80">Institut</p>
            <ul className="mt-6 flex flex-col gap-3 text-[0.9rem]">
              <li>
                <a href="#prestations" className="text-petale/75 hover:text-petale transition-colors">
                  Prestations
                </a>
              </li>
              <li>
                <a href="#institut" className="text-petale/75 hover:text-petale transition-colors">
                  L&apos;institut
                </a>
              </li>
              <li>
                <a href="#galerie" className="text-petale/75 hover:text-petale transition-colors">
                  Galerie
                </a>
              </li>
              <li>
                <a href="#avis" className="text-petale/75 hover:text-petale transition-colors">
                  Avis
                </a>
              </li>
              <li>
                <Link
                  href="/direction-artistique"
                  className="text-petale/75 hover:text-petale transition-colors"
                >
                  Direction artistique
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-petale/75 hover:text-petale transition-colors"
                >
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-lilas/80">Contact</p>
            <address className="mt-6 flex flex-col gap-3 text-[0.9rem] not-italic">
              <span className="text-petale/75">
                {site.adresse.rue}
                <br />
                {site.adresse.npa} {site.adresse.ville}
              </span>
              <a
                href={`tel:${site.telephoneE164}`}
                className="hover:text-petale text-petale/75 inline-flex items-center gap-2 transition-colors"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                {site.telephone}
              </a>
            </address>

            <div className="mt-7 flex gap-3">
              <a
                href={site.liens.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="border-petale/25 hover:bg-petale hover:text-prune inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={site.liens.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="border-petale/25 hover:bg-petale hover:text-prune inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-petale/15 text-petale/50 mt-16 flex flex-col gap-3 border-t pt-8 text-[0.75rem] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {annee} {site.raisonSociale} · IDE {site.ide}
          </p>
          <p className="tracking-[0.14em] uppercase">
            {site.adresse.ville} · {site.adresse.region} · Suisse
          </p>
        </div>
      </div>
    </footer>
  );
}
