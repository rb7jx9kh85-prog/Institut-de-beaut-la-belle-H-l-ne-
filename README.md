# Institut Belle-Hélène — site officiel

Site vitrine de l'**Institut Belle-Hélène Sàrl**, institut de beauté et onglerie
au Chemin du Verger 24, 1868 Collombey (Valais), en activité depuis 2009.

Direction artistique : **« L'orchidée réinventée » — Botanical Swiss Beauty**.

---

## 1. Le concept

L'identité historique de l'institut — orchidée Phalaenopsis violette, blanc,
calligraphie — n'est pas remplacée : elle est **réexécutée**. On garde les
quinze ans de reconnaissance visuelle acquise localement, on change tout le
reste : typographie éditoriale, respirations massives, filets d'un pixel,
alignements stricts. Le résultat évoque le calme, le soin, la précision et la
proximité, et non le salon d'onglerie générique.

Quatre principes structurent le site :

| Principe | Traduction concrète |
| --- | --- |
| L'orchidée comme territoire | Fleur vectorielle recadrée hors champ, jamais centrée, jamais purement décorative |
| Le blanc comme luxe | ~65 % de la surface reste vide, sections très aérées |
| L'émotion en serif, l'information en sans | Cormorant Garamond pour les titres, Manrope pour l'interface |
| Le mouvement, jamais le spectacle | Fondus-flous à la remontée, lévitation lente, marquee ; tout se coupe avec `prefers-reduced-motion` |

## 2. Nuancier

Huit couleurs, jamais plus de trois ou quatre simultanément à l'écran.

| Couleur | HEX | Rôle | Part |
| --- | --- | --- | --- |
| Orchidée Belle-Hélène | `#8C3A91` | Couleur signature : CTA, liens, prix, détails | 10 % |
| Prune profonde | `#4D214F` | Titres, footer, sections premium | 5 % |
| Mauve orchidée | `#B57FB2` | Secondaire : surtitres, filets, légendes | — |
| Lilas poudré | `#D9BED8` | Cartes, bordures, surfaces | — |
| Brume lilas | `#F1E7F0` | Fonds de sections secondaires, témoignages | 15 % |
| Blanc pétale | `#FCFAFB` | Fond principal | 65 % |
| Brun aubergine | `#382A32` | Texte courant | — |
| Rose pétale | `#E8C6D0` | Micro-accent, rappel de la vitrine | — |

**Dégradé signature** (usage parcimonieux) : `#4D214F → #8C3A91 → #B57FB2`
**Voile clair** (fonds, derrière une orchidée) : `#FCFAFB → #F1E7F0 → #E8D9E7`

Ces couleurs sont déclarées une seule fois dans `src/app/globals.css` et
exposées comme utilitaires Tailwind : `bg-orchidee`, `text-prune`,
`border-lilas`, `bg-brume`, `text-aubergine`, etc. La page
`/direction-artistique` affiche le nuancier complet, les dégradés et les
typographies — utile pour une présentation client.

## 3. Typographies

- **Cormorant Garamond** (300–600) — titres, citations, chiffres éditoriaux.
  Toujours en light ou en italique, interlignage serré, très grandes tailles.
- **Manrope** (300–600) — navigation, boutons, horaires, libellés. Capitales
  espacées (`letter-spacing: 0.18em`) pour les micro-labels.
- **Great Vibes** — uniquement la signature « Belle-Hélène », en rappel direct
  de la calligraphie de la vitrine. Jamais un paragraphe, jamais un titre.

## 4. Contenu du site

Page d'accueil, en une seule colonne narrative :

1. **Hero** — orchidée signature coupée par le bord de l'écran, note Google, CTA téléphone
2. **Bandeau défilant** des prestations
3. **Prestations** — six univers : Visage, Corps & bien-être, Épilation, Mains, Pieds, Regard
4. **L'institut** — photo de la vitrine, histoire, trois engagements
5. **Galerie** — visuels de l'institut + renvoi Instagram
6. **Avis** — 5,0 / 5 sur 9 avis Google
7. **FAQ** — rendez-vous, accès, durées, annulation, bons cadeaux
8. **Rendez-vous** — contact, adresse, horaires complets
9. **Plan d'accès** + footer

Pages annexes : `/direction-artistique` (nuancier et principes, `noindex`) et
`/mentions-legales`.

## 5. Données à confirmer avec Hélène

Le site est construit sur les informations publiques disponibles. Trois points
demandent une validation avant mise en ligne :

- **Horaires** — les annuaires se contredisent (local.ch / search.ch d'un côté,
  Allbiz de l'autre). La version retenue est celle de local.ch : lundi
  08:30–18:30, mardi 08:30–12:00, jeudi 08:30–18:30, fermé le reste de la
  semaine. À corriger dans `src/lib/site.ts`.
- **Durées des prestations** — indicatives, à ajuster prestation par prestation.
- **Tarifs** — volontairement absents du site ; à ajouter si l'institut le
  souhaite.
- **Lien Facebook** — le pointeur générique dans `src/lib/site.ts` doit être
  remplacé par l'URL réelle de la page.
- **Avis clients** — reformulés à partir de la note publique Google ; à
  remplacer par des citations réelles ou à retirer avant publication.

Toutes ces données sont centralisées dans **`src/lib/site.ts`** : c'est le seul
fichier à modifier pour mettre le contenu à jour.

## 6. Technique

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4** — tokens de la DA déclarés dans `globals.css`
- **motion/react** pour les animations, **shadcn/ui** (base Radix) pour l'accordéon
- **Orchidées 100 % vectorielles** (`src/components/orchid.tsx`) : nettes à
  toutes les tailles, aucune image lourde, teintes issues du nuancier
- SEO : métadonnées complètes, Open Graph, **JSON-LD `BeautySalon`** (adresse,
  horaires, note, téléphone) pour le référencement local
- Accessibilité : contrastes conformes, focus visibles, `prefers-reduced-motion`
  respecté, images décoratives en `aria-hidden`

### Composants 21st.dev

L'import direct depuis 21st.dev via le CLI shadcn a été tenté mais le registre
répond `Authentication required` : il exige une clé d'API. Les effets
correspondants ont donc été réécrits dans `src/components/motion-primitives.tsx`
(`Reveal`, `RevealWords`, `Marquee`, `GlowCard`), sans dépendance externe.
Avec une clé, ils peuvent être remplacés par :

```bash
npx shadcn@latest add "https://21st.dev/r/<auteur>/<composant>"
```

### Démarrer

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
```

Les images sources sont dans `public/images/` (`vitrine.jpeg`,
`carte-visite.jpeg`).

---

**Institut Belle-Hélène Sàrl** · Chemin du Verger 24, 1868 Collombey (VS) ·
079 623 93 56 · IDE CHE-114.988.112 · [@belleavechelene](https://www.instagram.com/belleavechelene/)
