import { ArrowDownRight, Phone, Star } from "lucide-react";
import { site } from "@/lib/site";
import { OrchidFlower } from "@/components/orchid";
import { Marquee, Reveal, RevealWords } from "@/components/motion-primitives";

const bandeau = [
  "Soins du visage",
  "Massages",
  "Épilation à la cire",
  "Manucure",
  "Ongles en gel",
  "Vernis permanent",
  "Beauté des pieds",
  "Teinture cils & sourcils",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-0 lg:pt-40">
      {/* voile lilas très léger derrière la composition florale */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-20%] right-[-10%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] rounded-full bg-[radial-gradient(circle,var(--color-brume),transparent_65%)]" />
        <div className="absolute bottom-[-30%] left-[-15%] h-[50vw] max-h-[620px] w-[50vw] max-w-[620px] rounded-full bg-[radial-gradient(circle,#F6EDF5,transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-4 lg:px-12">
        <div className="relative z-10 max-w-2xl">
          <Reveal delay={0.05}>
            <p className="eyebrow text-mauve flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="bg-mauve/60 inline-block h-px w-8 align-middle" />
              Institut Belle-Hélène
              <span className="text-lilas">·</span>
              Collombey · Valais
            </p>
          </Reveal>

          <h1 className="text-prune mt-7 font-display text-[clamp(3rem,8.2vw,6.6rem)] leading-[0.92] font-light">
            <RevealWords text="Prenez du temps" />
            <span className="block">
              {/* Le dégradé est porté par chaque mot : un parent en
                  background-clip:text ne peut pas peindre des enfants animés
                  (transform / filter créent leur propre contexte de rendu). */}
              <RevealWords
                text="pour vous."
                className="italic"
                wordClassName="text-gradient-orchidee"
                delay={0.25}
              />
            </span>
          </h1>

          <Reveal delay={0.45}>
            <p className="text-aubergine/75 mt-8 max-w-lg text-[1.02rem] leading-relaxed">
              Esthétique et onglerie à Collombey depuis {site.depuis}. Un institut à taille
              humaine où l&apos;on reçoit une personne à la fois, avec des soins pensés pour
              votre peau et un vrai moment de calme.
            </p>
          </Reveal>

          <Reveal delay={0.58}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${site.telephoneE164}`}
                className="group bg-orchidee text-petale hover:bg-prune inline-flex items-center gap-3 rounded-full px-9 py-4 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-all duration-500 hover:gap-4"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} />
                Prendre rendez-vous
              </a>
              <a
                href="#prestations"
                className="group text-prune border-lilas hover:border-orchidee hover:text-orchidee inline-flex items-center gap-2 rounded-full border px-8 py-4 text-[0.75rem] font-medium tracking-[0.18em] uppercase transition-colors duration-500"
              >
                Découvrir les prestations
                <ArrowDownRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.7}>
            <div className="text-aubergine/70 mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 text-[0.8rem]">
              <span className="flex items-center gap-2">
                <span className="text-orchidee flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
                  ))}
                </span>
                <strong className="text-prune font-medium">{site.note.valeur.toFixed(1)}</strong>
                <span className="text-aubergine/55">· {site.note.avis} avis Google</span>
              </span>
              <span className="bg-lilas hidden h-4 w-px sm:block" />
              <span className="tracking-wide">
                {site.adresse.rue} · {site.adresse.npa} {site.adresse.ville}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Orchidée signature, volontairement coupée par le bord de l'écran */}
        <div className="relative h-[62vw] max-h-[720px] min-h-[380px] lg:h-[78vh]">
          <div className="absolute top-1/2 left-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 animate-float lg:left-[62%] lg:h-[150%] lg:w-[150%]">
            <OrchidFlower className="h-full w-full drop-shadow-[0_40px_80px_rgba(77,33,79,0.14)]" />
          </div>
          <div className="absolute bottom-[6%] left-[2%] h-[34%] w-[34%] animate-float-slow lg:left-[-6%]">
            <OrchidFlower className="h-full w-full" teinte="lilas" opacity={0.85} />
          </div>
        </div>
      </div>

      {/* Bandeau des prestations */}
      <div className="border-y border-[#EFE4EE] bg-white/50 py-5">
        <Marquee slow>
          {bandeau.map((item) => (
            <span
              key={item}
              className="text-prune/70 flex items-center gap-8 px-8 font-display text-xl whitespace-nowrap italic sm:text-2xl"
            >
              {item}
              <span className="bg-mauve/50 inline-block h-1 w-1 rounded-full" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
