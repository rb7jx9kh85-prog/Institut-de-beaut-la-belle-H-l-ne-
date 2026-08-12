import Image from "next/image";
import { site, valeurs } from "@/lib/site";
import { OrchidBackdrop } from "@/components/orchid";
import { Reveal } from "@/components/motion-primitives";

export function Institut() {
  return (
    <section
      id="institut"
      className="bg-brume/60 relative scroll-mt-24 overflow-hidden py-28 lg:py-40"
    >
      <OrchidBackdrop variant="gauche" className="opacity-[0.16]" />

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="border-lilas/60 absolute -inset-3 border md:-inset-5" />
              <Image
                src="/images/vitrine.jpeg"
                alt={`La vitrine de l'${site.nom}, ${site.adresse.rue} à ${site.adresse.ville}`}
                width={1206}
                height={1140}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="relative h-[62vh] max-h-[640px] min-h-[340px] w-full object-cover"
                priority={false}
              />
              <div className="bg-petale absolute -right-4 -bottom-6 px-7 py-5 shadow-[0_24px_60px_-30px_rgba(77,33,79,0.4)] md:-right-8">
                <p className="text-prune font-signature text-4xl leading-none">Belle-Hélène</p>
                <p className="eyebrow text-mauve mt-2">Depuis {site.depuis}</p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="eyebrow text-mauve">L&apos;institut</p>
              <h2 className="text-prune mt-6 font-display text-[clamp(2.4rem,5vw,4rem)] leading-[1.03] font-light">
                Une maison discrète,
                <span className="text-gradient-orchidee block italic">tenue par une main sûre.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="text-aubergine/75 mt-8 flex flex-col gap-5 leading-relaxed">
                <p>
                  {site.gerante} a ouvert l&apos;{site.nom} en {site.depuis}, au Chemin du Verger,
                  à Collombey. Depuis, la même personne vous reçoit, vous conseille et réalise
                  votre soin du début à la fin.
                </p>
                <p>
                  L&apos;institut a été pensé comme une parenthèse : peu de bruit, une lumière
                  douce, des produits choisis un par un et un temps réellement consacré à chaque
                  cliente. Rien n&apos;y est standardisé, à commencer par le rythme.
                </p>
                <p>
                  C&apos;est aussi une adresse de proximité pour tout le Chablais : Collombey,
                  Muraz, Monthey, Vionnaz, Aigle. On y vient pour un soin ponctuel, on y revient
                  souvent par habitude.
                </p>
              </div>
            </Reveal>

            <div className="mt-12 flex flex-col gap-px bg-[#E4D6E3]">
              {valeurs.map((v, i) => (
                <Reveal key={v.titre} delay={0.1 + i * 0.08}>
                  <div className="bg-brume/60 flex gap-6 py-7 pr-4">
                    <span className="text-mauve/70 font-display text-2xl italic">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="text-prune font-display text-2xl font-normal">{v.titre}</h3>
                      <p className="text-aubergine/65 mt-2 text-[0.9rem] leading-relaxed">
                        {v.texte}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
