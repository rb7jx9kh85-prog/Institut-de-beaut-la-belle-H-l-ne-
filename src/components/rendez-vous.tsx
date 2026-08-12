import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { horaires, site } from "@/lib/site";
import { OrchidBackdrop } from "@/components/orchid";
import { Reveal } from "@/components/motion-primitives";
import { cn } from "@/lib/utils";

export function RendezVous() {
  return (
    <section
      id="rendez-vous"
      className="bg-prune text-petale relative scroll-mt-24 overflow-hidden py-28 lg:py-40"
    >
      <OrchidBackdrop className="opacity-[0.13] mix-blend-screen" />
      <div className="gradient-signature pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="eyebrow text-lilas">Rendez-vous</p>
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-light">
                Réservez votre
                <span className="text-lilas block italic">parenthèse.</span>
              </h2>
              <p className="text-petale/75 mt-8 max-w-md leading-relaxed">
                Les rendez-vous se prennent par téléphone ou par message. Si l&apos;institut est
                en soin, laissez un message : Hélène vous rappelle dès qu&apos;elle est
                disponible.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-12 flex flex-wrap gap-4">
                <a
                  href={`tel:${site.telephoneE164}`}
                  className="group bg-petale text-prune inline-flex items-center gap-3 rounded-full px-9 py-4 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-all duration-500 hover:gap-4"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.75} />
                  {site.telephone}
                </a>
                <a
                  href={site.liens.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-petale/35 hover:border-petale inline-flex items-center gap-3 rounded-full border px-8 py-4 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors duration-500"
                >
                  <InstagramIcon className="h-4 w-4" />
                  Écrire sur Instagram
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="border-petale/15 mt-14 grid gap-8 border-t pt-10 sm:grid-cols-2">
                <div>
                  <p className="text-lilas flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase">
                    <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Adresse
                  </p>
                  <p className="mt-4 font-display text-2xl leading-snug font-light">
                    {site.adresse.rue}
                    <span className="block">
                      {site.adresse.npa} {site.adresse.ville}
                    </span>
                  </p>
                  <a
                    href={site.liens.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-petale/70 hover:text-petale mt-4 inline-flex items-center gap-1.5 text-[0.8rem] underline decoration-[#B57FB2] underline-offset-4 transition-colors"
                  >
                    Ouvrir l&apos;itinéraire
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div>
                  <p className="text-lilas flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase">
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Contact
                  </p>
                  <p className="mt-4 font-display text-2xl leading-snug font-light">
                    {site.telephone}
                  </p>
                  <p className="text-petale/60 mt-4 text-[0.8rem] leading-relaxed">
                    Sur rendez-vous uniquement — merci de prévenir 24 h à l&apos;avance en cas
                    d&apos;empêchement.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Horaires */}
          <Reveal delay={0.2}>
            <div className="bg-petale/8 border-petale/15 border p-9 backdrop-blur-sm lg:p-11">
              <p className="text-lilas flex items-center gap-2 text-[0.7rem] tracking-[0.2em] uppercase">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                Horaires d&apos;ouverture
              </p>

              <ul className="mt-8 flex flex-col">
                {horaires.map((h) => (
                  <li
                    key={h.jour}
                    className={cn(
                      "border-petale/12 flex items-baseline justify-between gap-4 border-b py-4 last:border-b-0",
                      !h.ouvert && "opacity-45",
                    )}
                  >
                    <span className="font-display text-xl font-light">{h.jour}</span>
                    <span
                      className={cn(
                        "text-[0.82rem] tracking-[0.1em]",
                        h.ouvert ? "text-petale" : "text-petale/70",
                      )}
                    >
                      {h.plage}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-petale/55 mt-8 text-[0.78rem] leading-relaxed">
                Des rendez-vous peuvent être proposés hors de ces plages selon les disponibilités.
                N&apos;hésitez pas à demander.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
