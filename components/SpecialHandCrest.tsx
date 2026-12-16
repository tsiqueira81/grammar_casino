import React from 'react';
import { SPECIAL_HAND_INFO, type SpecialHand } from '../game/specialHands';

export interface SpecialHandCrestProps {
  hand: SpecialHand;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS = {
  xs: 'w-5 h-5',
  sm: 'w-7 h-7',
  md: 'w-10 h-10',
  lg: 'w-20 h-20',
};

/** Resolve a SpecialHand key even from a legacy banner payload that only has a title. */
export function resolveSpecialHandKey(banner?: { hand?: SpecialHand; title?: string } | null): SpecialHand | null {
  if (!banner) return null;
  if (banner.hand && SPECIAL_HAND_INFO[banner.hand]) return banner.hand;
  if (!banner.title) return null;
  const lower = banner.title.trim().toLowerCase();
  const keys = Object.keys(SPECIAL_HAND_INFO) as SpecialHand[];
  return keys.find(k => SPECIAL_HAND_INFO[k].title.toLowerCase() === lower) ?? null;
}

/** Accent tint classes per special hand, dual-polarity safe. */
export const SPECIAL_HAND_ACCENT: Record<SpecialHand, { ring: string; tint: string; tag: string }> = {
  finalTable: {
    ring: 'border-gc-gold/70',
    tint: 'text-gc-gold',
    tag: 'bg-gc-gold text-gc-on-gold',
  },
  secondLook: {
    ring: 'border-emerald-400/60',
    tint: 'text-emerald-600 dark:text-emerald-300',
    tag: 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border border-emerald-500/40',
  },
  spotlight: {
    ring: 'border-amber-400/65',
    tint: 'text-amber-700 dark:text-amber-300',
    tag: 'bg-amber-400/20 text-amber-900 dark:text-amber-200 border border-amber-400/45',
  },
  fixIt: {
    ring: 'border-rose-400/60',
    tint: 'text-rose-700 dark:text-rose-300',
    tag: 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border border-rose-400/45',
  },
  listening: {
    ring: 'border-sky-400/65',
    tint: 'text-sky-700 dark:text-sky-300',
    tag: 'bg-sky-500/15 text-sky-800 dark:text-sky-200 border border-sky-400/45',
  },
};

/**
 * Compact, resolution-independent Monte Carlo brushed-gold SVG crests for all 5 Special Hands.
 * Shared across the host projector and student phones.
 */
export const SpecialHandCrest: React.FC<SpecialHandCrestProps> = ({ hand, size = 'sm', className = '' }) => {
  const accent = SPECIAL_HAND_ACCENT[hand];
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`${SIZE_CLASS[size]} ${accent.tint} shrink-0 ${className}`}
    >
      {/* Brushed casino medallion double-rim */}
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="24" cy="24" r="18.2" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.65" />

      {hand === 'finalTable' && (
        <>
          {/* Royal crown & twin diamond pips */}
          <path
            d="M12 31L14.5 18L20 23.5L24 14L28 23.5L33.5 18L36 31H12Z"
            fill="currentColor"
            fillOpacity="0.28"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M13 34.5H35" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="12" r="2" fill="currentColor" />
        </>
      )}

      {hand === 'secondLook' && (
        <>
          {/* Circular return arrows framing a center diamond */}
          <path
            d="M34 21A10.5 10.5 0 0 0 15.5 17.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M14.5 13V18.5H20" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M14 27A10.5 10.5 0 0 0 32.5 30.5"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M33.5 35V29.5H28" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 20L27.5 24L24 28L20.5 24Z" fill="currentColor" />
        </>
      )}

      {hand === 'spotlight' && (
        <>
          {/* Stage spotlight beam & four-point star */}
          <path d="M18 13H30L35 34H13L18 13Z" fill="currentColor" fillOpacity="0.16" />
          <path d="M17 13H31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M24 17.5L26 22.5L31 24.5L26 26.5L24 31.5L22 26.5L17 24.5L22 22.5Z"
            fill="currentColor"
          />
        </>
      )}

      {hand === 'fixIt' && (
        <>
          {/* Precision drafting nib & repair check mark */}
          <path
            d="M16 32L18.5 23.5L29.5 12.5L35.5 18.5L24.5 29.5L16 32Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26.5 15.5L32.5 21.5" stroke="currentColor" strokeWidth="2" />
          <path d="M15 35H33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </>
      )}

      {hand === 'listening' && (
        <>
          {/* Classic studio headphones & twin acoustic waves */}
          <path
            d="M13 26V23A11 11 0 0 1 35 23V26"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <rect x="11.5" y="24.5" width="5" height="9" rx="2.5" fill="currentColor" />
          <rect x="31.5" y="24.5" width="5" height="9" rx="2.5" fill="currentColor" />
          <path d="M21 28.5V22.5M24 31V20M27 28.5V22.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
};

export default SpecialHandCrest;
