import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Prestations } from "@/components/prestations";
import { Institut } from "@/components/institut";
import { Galerie } from "@/components/galerie";
import { Avis, Faq } from "@/components/avis-faq";
import { RendezVous } from "@/components/rendez-vous";
import { Carte, SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Prestations />
        <Institut />
        <Galerie />
        <Avis />
        <Faq />
        <RendezVous />
        <Carte />
      </main>
      <SiteFooter />
    </>
  );
}
