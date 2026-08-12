"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Primitives d'animation maison (équivalents des effets « reveal / blur-in /
 * marquee » que l'on trouve sur 21st.dev), écrites ici avec motion/react.
 */

const eases = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  blur = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: "div" | "section" | "li" | "span";
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={cn("reveal-anim", className)}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, y, filter: blur ? "blur(10px)" : "blur(0px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.95, delay, ease: eases }}
    >
      {children}
    </Component>
  );
}

/** Révèle un texte mot à mot — réservé aux grands titres éditoriaux. */
export function RevealWords({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const mots = text.split(" ");

  const conteneur: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: delay } },
  };
  const mot: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: "0.5em", filter: "blur(8px)" },
    show: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: eases },
    },
  };

  return (
    <motion.span
      className={cn("reveal-anim inline-block", className)}
      variants={conteneur}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
    >
      {mots.map((m, i) => (
        <span key={`${m}-${i}`} className="inline-block align-bottom">
          <motion.span
            className={cn("reveal-anim inline-block", wordClassName)}
            variants={mot}
          >
            {m}
            {i < mots.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** Bandeau défilant infini, en pause au survol. */
export function Marquee({
  children,
  className,
  slow = false,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  slow?: boolean;
  reverse?: boolean;
}) {
  return (
    <div className={cn("marquee-mask group relative flex overflow-hidden", className)}>
      <div
        className={cn(
          "flex min-w-max shrink-0 items-center group-hover:[animation-play-state:paused]",
          slow ? "animate-marquee-slow" : "animate-marquee",
          reverse && "[animation-direction:reverse]",
        )}
      >
        <div className="flex items-center">{children}</div>
        <div className="flex items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Carte avec halo qui suit le curseur — accent discret sur fond blanc. */
export function GlowCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden transition-[transform,box-shadow] duration-500 hover:-translate-y-1",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 -top-24 h-40 bg-[radial-gradient(ellipse_at_center,var(--color-brume),transparent_70%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
      {children}
    </div>
  );
}
