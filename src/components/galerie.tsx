import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/brand-icons";
import { site } from "@/lib/site";
import { OrchidFlower } from "@/components/orchid";
import { Reveal } from "@/components/motion-primitives";

/**
 * Galerie construite sur les visuels réellement disponibles (photos de
 * l'institut + panneaux floraux vectoriels de la DA), avec un renvoi vers
 * Instagram pour les publications récentes.
 */
export function Galerie() {
  return (
    <section id="galerie" className="scroll-mt-24 py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <p className="eyebrow text-mauve">Galerie</p>
            <h2 className="text-prune mt-6 max-w-xl font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.03] font-light">
              L&apos;univers de la maison,
              <span className="text-gradient-orchidee block italic">en quelques images.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <a
              href={site.liens.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group text-prune border-lilas hover:border-orchidee hover:text-orchidee inline-flex items-center gap-3 rounded-full border px-7 py-3.5 text-[0.73rem] font-medium tracking-[0.18em] uppercase transition-colors duration-500"
            >
              <InstagramIcon className="h-4 w-4" />
              @belleavechelene
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3 md:grid-rows-2 lg:h-[76vh] lg:max-h-[760px]">
          <Reveal className="md:col-span-2 md:row-span-2 h-full" delay={0.05}>
            <figure className="group relative h-full min-h-[320px] overflow-hidden">
              <Image
                src="/images/vitrine.jpeg"
                alt="Vitrine de l'Institut Belle-Hélène à Collombey, calligraphie blanche et orchidée peinte"
                width={1206}
                height={1140}
                sizes="(max-width: 768px) 100vw, 60vw"
                className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.04]"
              />
              <figcaption className="from-prune/70 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-8">
                <p className="text-petale font-display text-2xl italic">
                  Chemin du Verger 24, Collombey
                </p>
                <p className="text-petale/75 mt-1 text-[0.78rem] tracking-[0.14em] uppercase">
                  La vitrine de l&apos;institut
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="h-full" delay={0.14}>
            <figure className="gradient-voile relative flex h-full min-h-[220px] items-center justify-center overflow-hidden">
              <OrchidFlower className="absolute -right-1/4 h-[150%] w-[150%] animate-float-slow" />
              <figcaption className="text-prune/80 relative px-6 text-center font-display text-2xl italic">
                Orchidée Phalaenopsis,
                <span className="block">signature de la maison</span>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal className="h-full" delay={0.2}>
            <figure className="group border-lilas/40 relative flex h-full min-h-[220px] items-center justify-center overflow-hidden border bg-white p-6">
              <Image
                src="/images/carte-visite.jpeg"
                alt="Carte de visite de l'Institut Belle-Hélène : esthétique et onglerie"
                width={1207}
                height={764}
                sizes="(max-width: 768px) 100vw, 30vw"
                className="max-h-full w-full object-contain transition-transform duration-[1400ms] group-hover:scale-[1.03]"
              />
            </figure>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="text-aubergine/50 mt-8 text-center text-[0.78rem]">
            Les réalisations les plus récentes — ongles, soins, nouveautés — sont publiées sur
            Instagram.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
