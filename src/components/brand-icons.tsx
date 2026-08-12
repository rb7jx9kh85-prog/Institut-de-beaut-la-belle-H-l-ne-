/**
 * Icônes de marque dessinées ici : lucide-react ne fournit plus les logos
 * de réseaux sociaux. Tracés simples, au trait, cohérents avec le reste.
 */

type Props = { className?: string };

export function InstagramIcon({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 8.5V6.8c0-.8.5-1.3 1.3-1.3H17.5V2.6h-2.4c-2.4 0-3.9 1.5-3.9 3.9v2h-2.3v3h2.3v9.9h3.3v-9.9h2.4l.5-3h-2.9Z" />
    </svg>
  );
}
