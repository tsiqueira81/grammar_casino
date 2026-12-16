import React from 'react';
import type { Award } from '../game/awards';

export interface AwardMedallionProps {
  id: Award['id'];
  className?: string;
}

const ACCENT: Record<Award['id'], { primary: string; gem: string }> = {
  sharpEye: { primary: 'text-gc-gold', gem: '#34d399' },
  hotStreak: { primary: 'text-amber-500 dark:text-amber-300', gem: '#fb923c' },
  fixer: { primary: 'text-emerald-600 dark:text-emerald-300', gem: '#f1cf72' },
  comeback: { primary: 'text-sky-600 dark:text-sky-300', gem: '#f1cf72' },
  boldBet: { primary: 'text-gc-gold', gem: '#60a5fa' },
};

/**
 * Bespoke luxury brushed-gold collector SVG medallions for the 5 end-of-game awards.
 * Crisp at 4K projector scale, dual-polarity safe across dark emerald and light ivory themes.
 */
export const AwardMedallion: React.FC<AwardMedallionProps> = ({ id, className = '' }) => {
  const { primary, gem } = ACCENT[id];
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`w-14 h-14 mx-auto ${primary} drop-shadow-[0_3px_8px_rgba(0,0,0,0.22)] ${className}`}
    >
      {/* Top ribbon clasp */}
      <path d="M23 5L27 12H37L41 5H23Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Scalloped gold collector rim */}
      <circle cx="32" cy="36" r="22" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="32" cy="36" r="18" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2.5" opacity="0.7" />

      {id === 'sharpEye' && (
        <>
          {/* Laurel arcs + precision bullseye gem */}
          <circle cx="32" cy="36" r="11" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="36" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="32" cy="36" r="2.8" fill={gem} />
          <path d="M32 21V25M32 47V51M17 36H21M43 36H47" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {id === 'hotStreak' && (
        <>
          {/* Sculpted triple-flame casino crest */}
          <path
            d="M32 21C35.5 26 41 29.5 41 36.5C41 42 37 46.5 32 46.5C27 46.5 23 42 23 36.5C23 32.5 25.5 29.5 27 27.5C27.2 30 28.5 31.2 29.5 31.2C29.2 27.2 30.2 23.5 32 21Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M32 33.5C34 36 35.5 38 35.5 40.5C35.5 42.6 34 44.2 32 44.2C30 44.2 28.5 42.6 28.5 40.5C28.5 38 30 36 32 33.5Z"
            fill={gem}
          />
        </>
      )}

      {id === 'fixer' && (
        <>
          {/* Heritage brass quill nib & precision check */}
          <path
            d="M41.5 25C36 25.5 30 28.5 26.5 34.5L23.5 44.5L33.5 41.5C39.5 38 42.5 32 41.5 25Z"
            fill="currentColor"
            fillOpacity="0.24"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M23.5 44.5L35 33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34.5" cy="33.5" r="2.2" fill={gem} />
        </>
      )}

      {id === 'comeback' && (
        <>
          {/* Rising gilded comeback chevron & wings */}
          <path
            d="M21 43L28 36L32.5 39.5L42 28.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M35.5 28.5H42V35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 47.5H43" stroke={gem} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
        </>
      )}

      {id === 'boldBet' && (
        <>
          {/* Faceted casino diamond inside high-roller chip */}
          <path
            d="M25.5 28H38.5L43 34.5L32 46.5L21 34.5L25.5 28Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M21 34.5H43M27 28L29.5 34.5L32 46.5L34.5 34.5L37 28" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M29.5 34.5L32 29.5L34.5 34.5L32 39.5Z" fill={gem} opacity="0.9" />
        </>
      )}
    </svg>
  );
};

/** Gilded casino crown SVG for the 1st-place podium champion. */
export const PodiumCrownCrest: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 44"
    fill="none"
    aria-hidden="true"
    className={`w-11 h-8 sm:w-14 sm:h-10 text-gc-gold drop-shadow-[0_3px_10px_rgba(241,207,114,0.45)] ${className}`}
  >
    <path
      d="M8 34L13 13L24 23L32 8L40 23L51 13L56 34H8Z"
      fill="currentColor"
      fillOpacity="0.28"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M10 39H54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="6" r="2.8" fill="currentColor" />
    <circle cx="12.5" cy="11" r="2.2" fill="currentColor" />
    <circle cx="51.5" cy="11" r="2.2" fill="currentColor" />
    <path d="M32 22L35.5 26.5L32 31L28.5 26.5Z" fill="#34d399" />
  </svg>
);

export default AwardMedallion;
