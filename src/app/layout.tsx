import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Great_Vibes } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const signature = Great_Vibes({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://institutbellehelene.ch"),
  title: {
    default: "Institut Belle-Hélène — Esthétique & onglerie à Collombey",
    template: "%s · Institut Belle-Hélène",
  },
  description:
    "Institut de beauté et onglerie à Collombey (Valais) depuis 2009. Soins du visage, massages, épilation, manucure, ongles en gel, beauté des pieds, teinture des cils et sourcils. Sur rendez-vous au 079 623 93 56.",
  keywords: [
    "institut de beauté Collombey",
    "onglerie Valais",
    "soin du visage Monthey",
    "ongles en gel Collombey",
    "épilation Chablais",
    "massage Collombey-Muraz",
    "Institut Belle-Hélène",
  ],
  authors: [{ name: site.raisonSociale }],
  openGraph: {
    type: "website",
    locale: "fr_CH",
    siteName: site.nom,
    title: "Institut Belle-Hélène — Esthétique & onglerie à Collombey",
    description:
      "Prenez du temps pour vous. Esthétique et onglerie à Collombey, en Valais, depuis 2009.",
    images: [{ url: "/images/vitrine.jpeg", width: 1206, height: 1140, alt: site.nom }],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FCFAFB",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: site.raisonSociale,
  alternateName: site.nom,
  description:
    "Institut de beauté et onglerie à Collombey (Valais) : soins du visage, massages, épilation à la cire, manucure, ongles en gel, vernis permanent, beauté des pieds, teinture des cils et sourcils.",
  image: "/images/vitrine.jpeg",
  telephone: site.telephoneE164,
  founder: { "@type": "Person", name: site.gerante },
  foundingDate: "2009",
  priceRange: "$$",
  currenciesAccepted: "CHF",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.adresse.rue,
    postalCode: site.adresse.npa,
    addressLocality: site.adresse.ville,
    addressRegion: "VS",
    addressCountry: "CH",
  },
  geo: { "@type": "GeoCoordinates", latitude: 46.2757, longitude: 6.9469 },
  sameAs: [site.liens.instagram],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: site.note.valeur,
    reviewCount: site.note.avis,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Thursday"],
      opens: "08:30",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday"],
      opens: "08:30",
      closes: "12:00",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr-CH"
      className={`${cormorant.variable} ${manrope.variable} ${signature.variable} h-full antialiased`}
    >
      <head>
        {/* Sans JavaScript, les blocs animés doivent rester visibles. */}
        <noscript>
          <style>{`.reveal-anim{opacity:1!important;filter:none!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="bg-petale text-aubergine flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
