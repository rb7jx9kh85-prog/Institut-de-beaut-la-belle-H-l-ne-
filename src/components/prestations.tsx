import { prestations } from "@/lib/site";
import { OrchidMark } from "@/components/orchid";
import { GlowCard, Reveal } from "@/components/motion-primitives";

export function Prestations() {
  return (
    <section id="prestations" className="relative scroll-mt-24 py-28 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-mauve">Prestations</p>
            <h2 className="text-prune mt-6 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] font-light">
              Six univers de soin,
              <span className="text-gradient-orchidee block italic">une même exigence.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-aubergine/70 max-w-md leading-relaxed lg:pb-3">
              Chaque rendez-vous commence par une question simple : de quoi avez-vous besoin
              aujourd&apos;hui ? Les protocoles s&apos;adaptent ensuite à votre peau, à vos ongles
              et au temps dont vous disposez. Les tarifs sont communiqués à la prise de
              rendez-vous, selon la prestation choisie.
            </p>
          </Reveal>
        </div>

        <div className="filet mt-16" />

        <div className="grid gap-px bg-[#EFE4EE] sm:grid-cols-2 lg:grid-cols-3">
          {prestations.map((p, i) => (
            <Reveal key={p.categorie} delay={0.05 * (i % 3)}>
              <GlowCard className="bg-petale flex h-full flex-col p-8 lg:p-10">
                <div className="flex items-start justify-between">
                  <span className="text-mauve/70 font-display text-3xl italic">{p.numero}</span>
                  <OrchidMark className="text-lilas h-8 w-8 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6" />
                </div>

                <h3 className="text-prune mt-8 font-display text-3xl font-light">
                  {p.categorie}
                </h3>
                <p className="text-aubergine/65 mt-3 text-[0.9rem] leading-relaxed">{p.intro}</p>

                <ul className="mt-8 flex flex-col gap-5 border-t border-[#EFE4EE] pt-7">
                  {p.soins.map((s) => (
                    <li key={s.nom}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-aubergine text-[0.95rem] font-medium">{s.nom}</span>
                        {s.duree ? (
                          <span className="text-mauve shrink-0 text-[0.7rem] tracking-[0.12em] whitespace-nowrap uppercase">
                            {s.duree}
                          </span>
                        ) : null}
                      </div>
                      <p className="text-aubergine/55 mt-1 text-[0.82rem] leading-relaxed">
                        {s.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </GlowCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="text-aubergine/55 mt-10 text-center text-[0.82rem]">
            Une prestation ne figure pas dans la liste ?{" "}
            <a
              href="#rendez-vous"
              className="text-orchidee underline decoration-[#E3C8E2] underline-offset-4 transition-colors hover:decoration-current"
            >
              Posez la question, elle est probablement possible.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
