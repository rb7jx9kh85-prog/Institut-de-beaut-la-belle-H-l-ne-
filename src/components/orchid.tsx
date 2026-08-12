import { cn } from "@/lib/utils";

/**
 * Orchidée Phalaenopsis dessinée en SVG — l'élément central de la DA.
 * Structure botanique : 1 sépale dorsal, 2 sépales latéraux, 2 pétales latéraux,
 * un labelle central. Tout est vectoriel : net à n'importe quelle taille, léger,
 * et coloré depuis le nuancier.
 */

const PETALE =
  "M0 0 C -34 -20, -54 -62, -36 -103 C -22 -134, 22 -134, 36 -103 C 54 -62, 34 -20, 0 0 Z";

type Teinte = "orchidee" | "mauve" | "lilas";

const teintes: Record<Teinte, { clair: string; moyen: string; fonce: string }> = {
  orchidee: { clair: "#E3C8E2", moyen: "#B061B0", fonce: "#7A2E80" },
  mauve: { clair: "#EFDDEE", moyen: "#C48FC1", fonce: "#9A55A0" },
  lilas: { clair: "#F7EDF6", moyen: "#DCC1DB", fonce: "#B98FB8" },
};

let compteur = 0;

export function OrchidFlower({
  className,
  teinte = "orchidee",
  opacity = 1,
}: {
  className?: string;
  teinte?: Teinte;
  opacity?: number;
}) {
  const id = `orch-${teinte}-${compteur++}`;
  const c = teintes[teinte];

  return (
    <svg
      viewBox="-200 -200 400 400"
      className={className}
      aria-hidden="true"
      focusable="false"
      style={{ opacity }}
    >
      <defs>
        <radialGradient id={`${id}-p`} cx="50%" cy="88%" r="82%">
          <stop offset="0%" stopColor={c.fonce} />
          <stop offset="42%" stopColor={c.moyen} />
          <stop offset="100%" stopColor={c.clair} />
        </radialGradient>
        <radialGradient id={`${id}-l`} cx="50%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FFF6FB" />
          <stop offset="55%" stopColor={c.clair} />
          <stop offset="100%" stopColor={c.moyen} />
        </radialGradient>
        <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.5" />
        </linearGradient>
      </defs>

      {/* sépales latéraux (arrière-plan) */}
      <g fill={`url(#${id}-p)`}>
        <path d={PETALE} transform="rotate(148) scale(0.88)" />
        <path d={PETALE} transform="rotate(-148) scale(0.88)" />
        {/* sépale dorsal */}
        <path d={PETALE} transform="rotate(0) scale(0.94)" />
        {/* grands pétales latéraux */}
        <path d={PETALE} transform="rotate(96) scale(1.32)" />
        <path d={PETALE} transform="rotate(-96) scale(1.32)" />
      </g>

      {/* nervures très fines */}
      <g stroke={`url(#${id}-v)`} strokeWidth="1.1" fill="none" opacity="0.65">
        <path d="M0 0 C 6 -40, 8 -70, 4 -104" transform="rotate(96) scale(1.32)" />
        <path d="M0 0 C -6 -40, -10 -70, -6 -104" transform="rotate(96) scale(1.32)" />
        <path d="M0 0 C 6 -40, 8 -70, 4 -104" transform="rotate(-96) scale(1.32)" />
        <path d="M0 0 C -6 -40, -10 -70, -6 -104" transform="rotate(-96) scale(1.32)" />
        <path d="M0 0 C 4 -44, 6 -74, 2 -100" transform="scale(0.94)" />
      </g>

      {/* labelle central */}
      <g>
        <path
          d="M-16 6 C -44 22, -46 62, -20 78 C -8 86, 8 86, 20 78 C 46 62, 44 22, 16 6 Z"
          fill={`url(#${id}-l)`}
        />
        <path d="M-30 -2 C -52 -18, -60 -44, -44 -52 C -30 -58, -20 -36, -18 -8 Z" fill={c.clair} />
        <path d="M30 -2 C 52 -18, 60 -44, 44 -52 C 30 -58, 20 -36, 18 -8 Z" fill={c.clair} />
        <ellipse cx="0" cy="10" rx="17" ry="21" fill="#FFFDFE" opacity="0.92" />
        <path d="M-9 62 C -3 52, 3 52, 9 62 C 3 74, -3 74, -9 62 Z" fill={c.fonce} opacity="0.85" />
        <circle cx="0" cy="4" r="6" fill={c.fonce} opacity="0.55" />
      </g>
    </svg>
  );
}

/**
 * Composition florale flottante utilisée en fond de section.
 * Purement décorative, non interactive, sans coût de rendu côté client.
 */
export function OrchidBackdrop({
  className,
  variant = "droite",
}: {
  className?: string;
  variant?: "droite" | "gauche";
}) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className={cn(
          "absolute top-[-8%] h-[52vw] w-[52vw] max-h-[560px] max-w-[560px] animate-float",
          variant === "droite" ? "right-[-14%]" : "left-[-14%]",
        )}
      >
        <OrchidFlower className="h-full w-full" teinte="orchidee" opacity={0.9} />
      </div>
      <div
        className={cn(
          "absolute top-[26%] h-[34vw] w-[34vw] max-h-[380px] max-w-[380px] animate-float-slow",
          variant === "droite" ? "right-[16%]" : "left-[16%]",
        )}
      >
        <OrchidFlower className="h-full w-full" teinte="mauve" opacity={0.7} />
      </div>
      <div
        className={cn(
          "absolute bottom-[-6%] h-[26vw] w-[26vw] max-h-[300px] max-w-[300px] animate-float",
          variant === "droite" ? "right-[-4%]" : "left-[-4%]",
        )}
      >
        <OrchidFlower className="h-full w-full" teinte="lilas" opacity={0.75} />
      </div>
    </div>
  );
}

/** Petit glyphe d'orchidée utilisé comme puce ou séparateur. */
export function OrchidMark({ className }: { className?: string }) {
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d={PETALE} transform="rotate(148) scale(0.8)" opacity="0.55" />
        <path d={PETALE} transform="rotate(-148) scale(0.8)" opacity="0.55" />
        <path d={PETALE} transform="scale(0.86)" opacity="0.75" />
        <path d={PETALE} transform="rotate(96) scale(1.2)" opacity="0.9" />
        <path d={PETALE} transform="rotate(-96) scale(1.2)" opacity="0.9" />
        <ellipse cx="0" cy="14" rx="26" ry="34" opacity="0.4" />
      </g>
    </svg>
  );
}
