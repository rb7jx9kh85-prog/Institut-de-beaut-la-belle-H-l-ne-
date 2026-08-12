import { Star } from "lucide-react";
import { avis, faq, site } from "@/lib/site";
import { OrchidMark } from "@/components/orchid";
import { Reveal } from "@/components/motion-primitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function Avis() {
  return (
    <section
      id="avis"
      className="bg-brume/60 relative scroll-mt-24 overflow-hidden py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <OrchidMark className="text-mauve/50 h-10 w-10" />
            <p className="eyebrow text-mauve mt-6">Avis</p>
            <h2 className="text-prune mt-5 max-w-2xl font-display text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.05] font-light">
              <span className="text-gradient-orchidee italic">
                {site.note.valeur.toFixed(1)} sur 5
              </span>{" "}
              — la fidélité des clientes dit l&apos;essentiel.
            </h2>
            <span className="text-orchidee mt-6 flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
              ))}
            </span>
            <p className="text-aubergine/55 mt-3 text-[0.8rem] tracking-[0.14em] uppercase">
              {site.note.avis} avis Google
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px bg-[#E4D6E3] md:grid-cols-3">
          {avis.map((a, i) => (
            <Reveal key={a.texte} delay={0.06 * i}>
              <figure className="bg-brume/60 flex h-full flex-col justify-between p-9 lg:p-11">
                <blockquote className="text-prune/90 font-display text-2xl leading-[1.35] font-light italic">
                  « {a.texte} »
                </blockquote>
                <figcaption className="mt-8 border-t border-[#E4D6E3] pt-5">
                  <span className="text-aubergine block text-[0.85rem] font-medium">
                    {a.auteur}
                  </span>
                  <span className="text-mauve mt-1 block text-[0.7rem] tracking-[0.16em] uppercase">
                    {a.contexte}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
        <Reveal>
          <p className="eyebrow text-mauve">Questions fréquentes</p>
          <h2 className="text-prune mt-6 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] leading-[1.05] font-light">
            Tout ce qu&apos;il faut savoir
            <span className="text-gradient-orchidee block italic">avant de venir.</span>
          </h2>
          <p className="text-aubergine/65 mt-6 max-w-sm text-[0.92rem] leading-relaxed">
            Une autre question ? Un appel ou un message suffit, on vous répond simplement.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <Accordion type="single" collapsible className="w-full">
            {faq.map((f) => (
              <AccordionItem
                key={f.q}
                value={f.q}
                className="border-b border-[#EFE4EE] last:border-b-0"
              >
                <AccordionTrigger className="text-prune py-6 text-left font-display text-xl font-normal hover:no-underline lg:text-2xl">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-aubergine/70 pb-7 text-[0.95rem] leading-relaxed">
                  {f.r}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
