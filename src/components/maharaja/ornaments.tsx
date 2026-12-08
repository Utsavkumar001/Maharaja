import { motion } from "framer-motion";
import type { ReactNode } from "react";

import type { WeddingImage } from "@/config/weddingData";
import { cn } from "@/lib/utils";

/** Mughal ogee arch in a unit box, shared by the clip path and the gold outlines. */
const ARCH_PATH =
  "M0,1 L0,0.33 C0,0.23 0.1,0.19 0.2,0.16 C0.27,0.14 0.3,0.115 0.33,0.09 C0.4,0.075 0.46,0.045 0.5,0 C0.54,0.045 0.6,0.075 0.67,0.09 C0.7,0.115 0.73,0.14 0.8,0.16 C0.9,0.19 1,0.23 1,0.33 L1,1 Z";

/** Render once per page: defines the arch clip path used by `clip-arch`. */
export function ArchDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <defs>
        <clipPath id="maharaja-arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

function ArchOutline({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1 1"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 size-full overflow-visible", className)}
    >
      <path
        d={ARCH_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A portrait set in a double gold Mughal arch, like a framed court painting. */
export function ArchPortrait({
  image,
  className,
  priority = false,
  sizes,
}: {
  image: WeddingImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={cn("relative aspect-[3/4] p-2.5 text-gold sm:p-3", className)}>
      <ArchOutline className="opacity-60" />
      <div className="relative size-full">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          sizes={sizes}
          className="clip-arch size-full object-cover"
        />
        <ArchOutline />
      </div>
    </div>
  );
}

/** Round royal seal with the couple's initials. */
export function Monogram({
  bride,
  groom,
  className,
}: {
  bride: string;
  groom: string;
  className?: string;
}) {
  const petals = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return { x: 100 + Math.cos(a) * 86, y: 100 + Math.sin(a) * 86 };
  });
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Monogram of ${bride} and ${groom}`}
      className={cn("text-gold", className)}
    >
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="96" strokeWidth="1" />
        {petals.map((p, i) => (
          <circle key={i} cx={p.x.toFixed(2)} cy={p.y.toFixed(2)} r="7.5" strokeWidth="0.8" />
        ))}
        <circle cx="100" cy="100" r="76" strokeWidth="1.4" />
        <circle cx="100" cy="100" r="70" strokeWidth="0.6" strokeDasharray="1 4" />
        <path d="M100 38 l5 7 -5 7 -5 -7z M100 148 l5 7 -5 7 -5 -7z" strokeWidth="0.8" />
      </g>
      <g
        fill="currentColor"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        <text x="72" y="118" fontSize="58">
          {bride}
        </text>
        <text x="100" y="110" fontSize="22" fontStyle="italic" opacity="0.85">
          &amp;
        </text>
        <text x="129" y="118" fontSize="58">
          {groom}
        </text>
      </g>
    </svg>
  );
}

/** Traditional separator: fine rules meeting at a lotus bud. */
export function Divider({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 24"
      className={cn("mx-auto h-5 w-48 text-gold sm:w-60", className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M4 12h84M152 12h84" />
        <path d="M96 12c6-8 14-8 24-10 10 2 18 2 24 10-6 8-14 8-24 10-10-2-18-2-24-10z" />
        <path d="M108 12c4-4 8-5 12-6 4 1 8 2 12 6-4 4-8 5-12 6-4-1-8-2-12-6z" />
        <circle cx="120" cy="12" r="1.6" fill="currentColor" />
        <circle cx="92" cy="12" r="1.4" fill="currentColor" />
        <circle cx="148" cy="12" r="1.4" fill="currentColor" />
      </g>
    </svg>
  );
}

function Corner({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      className={cn("pointer-events-none absolute size-10 text-gold sm:size-14", className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M2 58V16C2 8 8 2 16 2h42" />
        <path d="M9 58V22c0-7 6-13 13-13h36" opacity="0.6" />
        <path d="M16 30c0-8 6-14 14-14M22 34c0-7 5-12 12-12" opacity="0.8" />
        <path d="M16 16c6-1 10 1 12 6-5 0-9-1-12-6z" fill="currentColor" stroke="none" />
        <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/** Double-ruled gold frame with flourished corners. */
export function OrnateFrame({
  children,
  className,
  innerClassName,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={cn("relative border border-gold/70 p-1.5 sm:p-2", className)}>
      <div className={cn("relative border border-gold/40", innerClassName)}>
        <Corner className="left-1 top-1" />
        <Corner className="right-1 top-1 -scale-x-100" />
        <Corner className="bottom-1 left-1 -scale-y-100" />
        <Corner className="bottom-1 right-1 -scale-100" />
        {children}
      </div>
    </div>
  );
}

/** Jaali lattice laid faintly over a section's ground. */
export function JaaliOverlay({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("bg-jaali pointer-events-none absolute inset-0 opacity-[0.07]", className)}
    />
  );
}

/** Scroll-triggered reveal. Movement is dropped for visitors who prefer reduced motion. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: string;
  /** "light" for parchment and ivory grounds, "dark" for emerald grounds. */
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <p
        className={cn(
          "text-[0.68rem] font-medium uppercase tracking-[0.42em]",
          tone === "dark" ? "text-champagne/80" : "text-gold-deep",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-[1.7rem] uppercase leading-tight tracking-[0.14em] sm:text-4xl",
          tone === "dark" ? "text-gold" : "text-emerald",
        )}
      >
        {title}
      </h2>
      <Divider className="mt-5" />
    </Reveal>
  );
}

/** Shared button look: gold on emerald grounds, emerald on light grounds. */
export function royalButtonClass(tone: "gold" | "emerald" = "gold") {
  return cn(
    "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden border px-7 py-3 text-[0.72rem] font-medium uppercase tracking-[0.3em] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-50",
    tone === "gold"
      ? "border-gold bg-gold/10 text-champagne hover:bg-gold hover:text-deep focus-visible:outline-gold"
      : "border-emerald bg-emerald text-champagne hover:bg-forest focus-visible:outline-emerald",
  );
}
