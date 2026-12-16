import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface CasinoTitleProps {
  /** 'hero' for the grand projector lobby marquee; 'compact' for the phone join header. */
  variant?: 'hero' | 'compact';
  subtitle?: string;
  className?: string;
}

/**
 * Miniature Art Deco crowned-spade emblem shared by the hero marquee and compact phone lockup.
 * Pure inline SVG (zero network fetches, crisp at 4K projector scale).
 */
export const CrownSpadeCrest: React.FC<{ className?: string; idPrefix: string }> = ({
  className = 'w-12 h-10',
  idPrefix,
}) => (
  <svg viewBox="0 0 88 64" fill="none" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id={`${idPrefix}-gold`} x1="12" y1="4" x2="76" y2="60" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="28%" stopColor="#f8de86" />
        <stop offset="55%" stopColor="#d9a536" />
        <stop offset="82%" stopColor="#f3cf72" />
        <stop offset="100%" stopColor="#9c6c18" />
      </linearGradient>
      <linearGradient id={`${idPrefix}-emerald`} x1="44" y1="22" x2="44" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1c7a56" />
        <stop offset="100%" stopColor="#072b1e" />
      </linearGradient>
    </defs>

    {/* Subtle Art Deco sunburst rays behind crown */}
    <g stroke={`url(#${idPrefix}-gold)`} strokeWidth="1.2" strokeLinecap="round" opacity="0.55">
      <path d="M44 4V11" />
      <path d="M29 8L33 14" />
      <path d="M59 8L55 14" />
      <path d="M17 17L24 21" />
      <path d="M71 17L64 21" />
    </g>

    {/* Royal 3-peak crown */}
    <path
      d="M28 24L32 13L40 19L44 10L48 19L56 13L60 24H28Z"
      fill={`url(#${idPrefix}-gold)`}
      stroke="#5c3b07"
      strokeWidth="0.9"
      strokeLinejoin="round"
    />
    <circle cx="44" cy="9" r="2.2" fill="#fffbeb" />
    <circle cx="31.5" cy="12.5" r="1.7" fill="#fef08a" />
    <circle cx="56.5" cy="12.5" r="1.7" fill="#fef08a" />

    {/* Faceted diamond shield housing the casino spade */}
    <path
      d="M44 24L65 40L44 58L23 40L44 24Z"
      fill={`url(#${idPrefix}-emerald)`}
      stroke={`url(#${idPrefix}-gold)`}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path
      d="M44 28.5L59.5 40L44 53.5L28.5 40L44 28.5Z"
      stroke={`url(#${idPrefix}-gold)`}
      strokeWidth="0.9"
      opacity="0.65"
    />

    {/* Sculpted gold spade core */}
    <path
      d="M44 32C44 32 36.5 37.8 36.5 41.8C36.5 44.3 38.4 45.8 40.5 45.8C41.8 45.8 42.8 45.1 43.3 44.3C43.1 46.2 42.3 47.7 41.1 48.8H46.9C45.7 47.7 44.9 46.2 44.7 44.3C45.2 45.1 46.2 45.8 47.5 45.8C49.6 45.8 51.5 44.3 51.5 41.8C51.5 37.8 44 32 44 32Z"
      fill={`url(#${idPrefix}-gold)`}
    />
  </svg>
);

/** Crisp 4-point specular star glint for subtle metallic light catch on the marquee. */
const SpecularGlint: React.FC<{ className: string; delay: number; reduced: boolean }> = ({
  className,
  delay,
  reduced,
}) => {
  if (reduced) return null;
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      initial={{ opacity: 0, scale: 0.3, rotate: 0 }}
      animate={{
        opacity: [0, 0.95, 0.25, 0],
        scale: [0.35, 1.12, 0.65, 0.35],
        rotate: [0, 45, 90, 90],
      }}
      transition={{
        duration: 2.2,
        delay,
        repeat: Infinity,
        repeatDelay: 5.2,
        ease: 'easeInOut',
      }}
    >
      <path
        d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z"
        fill="#fffbeb"
      />
    </motion.svg>
  );
};

export const CasinoTitle: React.FC<CasinoTitleProps> = ({
  variant = 'hero',
  subtitle = 'Place your bets on English grammar.',
  className = '',
}) => {
  const prefersReduced = Boolean(useReducedMotion());

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-2 select-none ${className}`}>
        <CrownSpadeCrest idPrefix="gc-compact-crest" className="w-7 h-6 shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]" />
        <p className="font-logo gc-title-foil-compact font-bold text-[15px] sm:text-[18px] tracking-[0.07em] sm:tracking-[0.11em] uppercase m-0 whitespace-nowrap leading-none">
          <span className="text-[1.14em]">G</span>rammar{' '}
          <span className="text-[1.14em]">C</span>asino
        </p>
      </div>
    );
  }

  return (
    <header className={`relative text-center mb-7 sm:mb-8 select-none ${className}`}>
      {/* Warm chandelier overhead spotlight bloom on the felt (no layout impact) */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 0.85 } : { opacity: 0, scale: 0.88 }}
        animate={
          prefersReduced
            ? { opacity: 0.85 }
            : { opacity: [0.75, 0.98, 0.75], scale: [0.97, 1.03, 0.97] }
        }
        transition={
          prefersReduced
            ? { duration: 0 }
            : { duration: 6.4, repeat: Infinity, ease: 'easeInOut' }
        }
        className="gc-marquee-halo pointer-events-none absolute -inset-x-6 -top-8 -bottom-4 mx-auto max-w-3xl rounded-full blur-3xl"
      />

      <div className="relative mx-auto inline-flex flex-col items-center max-w-full px-3 sm:px-8 pt-1 pb-2">
        {/* Top Art Deco architectural arch: expanding brass wings + crowned spade crest */}
        <div className="relative w-full flex items-center justify-center gap-3 sm:gap-5 mb-1.5 sm:mb-2">
          {/* Left stepped marquee wing */}
          <motion.svg
            viewBox="0 0 220 26"
            fill="none"
            aria-hidden="true"
            className="w-16 sm:w-44 md:w-56 h-5 text-gc-gold shrink-0"
            initial={prefersReduced ? false : { opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            style={{ transformOrigin: '100% 50%' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <path d="M218 13H26L14 23H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
            <path d="M218 8H42L34 13" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
            <path d="M218 18H56" stroke="currentColor" strokeWidth="0.85" opacity="0.35" />
            <path d="M26 9L30 13L26 17L22 13Z" fill="currentColor" opacity="0.9" />
            <circle cx="4" cy="23" r="2" fill="currentColor" opacity="0.7" />
          </motion.svg>

          {/* Center Crowned Spade Crest */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.65, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            whileHover={prefersReduced ? undefined : { scale: 1.07, y: -1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.04 }}
            className="relative shrink-0"
          >
            <CrownSpadeCrest
              idPrefix="gc-hero-crest"
              className="w-12 h-9 sm:w-16 sm:h-12 drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
            />
            <SpecularGlint className="w-3.5 h-3.5 -top-1 left-1/2 -translate-x-1/2" delay={0.9} reduced={prefersReduced} />
          </motion.div>

          {/* Right stepped marquee wing (mirrored inside SVG so scaleX expands cleanly outward) */}
          <motion.svg
            viewBox="0 0 220 26"
            fill="none"
            aria-hidden="true"
            className="w-16 sm:w-44 md:w-56 h-5 text-gc-gold shrink-0"
            initial={prefersReduced ? false : { opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            style={{ transformOrigin: '0% 50%' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <g transform="translate(220 0) scale(-1 1)">
              <path d="M218 13H26L14 23H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.82" />
              <path d="M218 8H42L34 13" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
              <path d="M218 18H56" stroke="currentColor" strokeWidth="0.85" opacity="0.35" />
              <path d="M26 9L30 13L26 17L22 13Z" fill="currentColor" opacity="0.9" />
              <circle cx="4" cy="23" r="2" fill="currentColor" opacity="0.7" />
            </g>
          </motion.svg>
        </div>

        {/* Monumental Chiseled Metallic Marquee Wordmark */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.58, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-block px-2 sm:px-5 py-0.5"
        >
          {/* Decorative Art Deco stepped corner brackets flanking the title */}
          <motion.span
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-10 border-l-[1.5px] border-t-[1.5px] border-b-[1.5px] border-gc-gold/55"
          />
          <motion.span
            aria-hidden="true"
            initial={prefersReduced ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-10 border-r-[1.5px] border-t-[1.5px] border-b-[1.5px] border-gc-gold/55"
          />

          <div className="relative inline-block">
            {/* Layer 1: Cast-brass dimensional extrusion shadow underneath */}
            <span
              aria-hidden="true"
              className="gc-title-extrude font-logo block px-1 text-[38px] sm:text-[58px] md:text-[70px] leading-[1.04] font-bold uppercase tracking-[0.09em] sm:tracking-[0.12em] pointer-events-none select-none"
            >
              <span className="gc-title-cap">G</span>rammar{' '}
              <span className="gc-title-cap">C</span>asino
            </span>

            {/* Layer 2: Primary 24K brushed-gold chiseled foil face (semantic H1) */}
            <h1 className="gc-title-foil font-logo relative m-0 px-1 text-[38px] sm:text-[58px] md:text-[70px] leading-[1.04] font-bold uppercase tracking-[0.09em] sm:tracking-[0.12em]">
              <span className="gc-title-cap">G</span>rammar{' '}
              <span className="gc-title-cap">C</span>asino
            </h1>

            {/* Layer 3: Clipped molten-gold specular spotlight sweep over the lettering */}
            {!prefersReduced && (
              <span
                aria-hidden="true"
                className="gc-title-glint-layer font-logo block px-1 text-[38px] sm:text-[58px] md:text-[70px] leading-[1.04] font-bold uppercase tracking-[0.09em] sm:tracking-[0.12em] pointer-events-none select-none"
              >
                <span className="gc-title-cap">G</span>rammar{' '}
                <span className="gc-title-cap">C</span>asino
              </span>
            )}

            {/* Delicate corner star glints catching the serif peaks */}
            <SpecularGlint className="w-4 h-4 -top-1 left-[2%] sm:left-[1%]" delay={1.8} reduced={prefersReduced} />
            <SpecularGlint className="w-3.5 h-3.5 bottom-1 right-[1%]" delay={4.4} reduced={prefersReduced} />
          </div>
        </motion.div>

        {/* Bottom architectural double brass rule */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2.5 flex items-center justify-center gap-2.5 w-full max-w-xl"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gc-gold/70 to-gc-gold/90" />
          <svg viewBox="0 0 36 12" fill="none" className="w-8 h-3 text-gc-gold shrink-0">
            <path d="M18 1L23 6L18 11L13 6Z" fill="currentColor" opacity="0.92" />
            <path d="M7 3.5L9.5 6L7 8.5L4.5 6Z" fill="currentColor" opacity="0.55" />
            <path d="M29 3.5L31.5 6L29 8.5L26.5 6Z" fill="currentColor" opacity="0.55" />
          </svg>
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-gc-gold/70 to-gc-gold/90" />
        </motion.div>

        {/* Grand salon subtitle */}
        {subtitle && (
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2.5 font-sentence italic text-gc-lead sm:text-[20px] tracking-[0.02em] text-gc-ink/85 dark:text-amber-100/85"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </header>
  );
};

export default CasinoTitle;
