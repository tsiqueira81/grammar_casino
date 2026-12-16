import React from 'react';
import type { ChallengeFormat, PowerUpKey } from '../types';
import PowerUpIcon, { POWERUP_ART, type PowerUpIconSize } from './PowerUpIcon';

/**
 * Luxury Monte Carlo brushed-gold & emerald custom SVG icon library for all non-power-up
 * icons across Grammar Casino (projector, modals, wheel, betting cards, and phones).
 *
 * Uses pure inline vector geometry with zero external dependencies and no duplicate SVG IDs,
 * keeping both the projector and lightweight student phone bundles crisp and 100% free.
 */

const GOLD_LIGHT = '#fde68a';
const GOLD_MID = '#e5b23a';
const GOLD_DEEP = '#9a6708';
const EMERALD = '#10b981';
const EMERALD_DARK = '#065f46';
const RUBY = '#e11d48';
const RUBY_LIGHT = '#fda4af';
const ICE = '#38bdf8';
const ICE_LIGHT = '#bae6fd';
const IVORY = '#fffbeb';

export interface IconBaseProps {
  className?: string;
}

/* ============================================================================
 * 1. CHALLENGE FORMAT ICONS (all 8 formats)
 * ========================================================================== */

export const FormatIcon: React.FC<{ format: ChallengeFormat; className?: string }> = ({
  format,
  className = 'w-6 h-6',
}) => {
  const wrap = `inline-block shrink-0 ${className}`;
  switch (format) {
    case 'binary':
      // Brushed-gold casino balance scales (Valid vs Flawed)
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <path d="M12 5.2v12.2M8.2 18h7.6" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.4 8.6h11.2" stroke={GOLD_MID} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.4 8.6 4.6 13h3.6L6.4 8.6Z" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="0.9" strokeLinejoin="round" />
          <path d="M17.6 8.6 15.8 13h3.6l-1.8-4.4Z" fill={RUBY} stroke={GOLD_LIGHT} strokeWidth="0.9" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.4" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'multipleChoice':
      // Four casino option tiles A/B/C/D with emerald pick highlight
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <rect x="6" y="6" width="5.2" height="5.2" rx="1.2" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1" />
          <rect x="12.8" y="6" width="5.2" height="5.2" rx="1.2" fill="#0d3b2e" stroke={GOLD_MID} strokeWidth="1" />
          <rect x="6" y="12.8" width="5.2" height="5.2" rx="1.2" fill="#0d3b2e" stroke={GOLD_MID} strokeWidth="1" />
          <rect x="12.8" y="12.8" width="5.2" height="5.2" rx="1.2" fill="#0d3b2e" stroke={GOLD_MID} strokeWidth="1" />
          <path d="M7.5 8.7 8.4 9.6 10 7.7" stroke={IVORY} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'openCloze':
      // Gold fountain nib writing into an underlined gap
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <path d="M6 17.4h12" stroke={EMERALD} strokeWidth="1.7" strokeLinecap="round" strokeDasharray="3 2" />
          <path d="M15.8 5.8 18.2 8.2 11.4 15 8.2 15.8 9 12.6 15.8 5.8Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
          <path d="M14.2 7.4 16.6 9.8" stroke={GOLD_DEEP} strokeWidth="1" />
        </svg>
      );
    case 'wordFormation':
      // Alchemical gold morph helix / root crystal transforming
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <path d="M8.2 5.8c0 3.2 7.6 3.2 7.6 6.2s-7.6 3-7.6 6.2" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M15.8 5.8c0 3.2-7.6 3.2-7.6 6.2s7.6 3 7.6 6.2" stroke={EMERALD} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9.3 8.5h5.4M9.3 15.5h5.4" stroke={GOLD_MID} strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="12" cy="12" r="1.5" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'keyWordTransformation':
      // Ornate Monte Carlo brass skeleton key
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <circle cx="8.8" cy="12" r="3" fill={EMERALD_DARK} stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <circle cx="8.8" cy="12" r="1" fill={GOLD_LIGHT} />
          <path d="M11.8 12h6.6M15.4 12v2.4M17.8 12v2.8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'spotError':
      // Gold jeweler's loupe with crimson flaw highlight
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <circle cx="10.6" cy="10.6" r="4.1" fill="#0b352a" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <path d="M13.8 13.8 17.6 17.6" stroke={GOLD_MID} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M9.3 9.3l2.6 2.6M11.9 9.3l-2.6 2.6" stroke={RUBY_LIGHT} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'wordOrder':
      // Interlocking gold & emerald tiles in sequence
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <rect x="5.4" y="9.2" width="4.4" height="5.6" rx="1" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="0.9" />
          <rect x="9.8" y="7.4" width="4.4" height="5.6" rx="1" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="0.9" />
          <rect x="14.2" y="10.6" width="4.4" height="5.6" rx="1" fill="#0d3b2e" stroke={GOLD_LIGHT} strokeWidth="0.9" />
          <path d="M7.6 16.5c2.2 1.2 6.6 1.2 8.8 0" stroke={GOLD_LIGHT} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'mixed':
    default:
      // Twin crossed golden shuffle ribbons with emerald diamond center
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.4" />
          <path d="M6.2 8.5h3l5.6 7h3M15.8 13.5l2 2-2 2" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.2 15.5h3l5.6-7h3M15.8 6.5l2 2-2 2" stroke={EMERALD} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 10.6 13.4 12 12 13.4 10.6 12Z" fill={GOLD_LIGHT} />
        </svg>
      );
  }
};

/* ============================================================================
 * 2. GRAMMAR TOPIC ICONS (all 13 topics in RoundSettingsModal)
 * ========================================================================== */

export const TopicIcon: React.FC<{ topic: string; className?: string }> = ({
  topic,
  className = 'w-6 h-6',
}) => {
  const wrap = `inline-block shrink-0 ${className}`;
  switch (topic) {
    case 'Collocations':
      // Twin linked gold rings
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <circle cx="9.6" cy="12" r="3.4" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <circle cx="14.4" cy="12" r="3.4" stroke={EMERALD} strokeWidth="1.6" />
        </svg>
      );
    case 'Comparatives and Superlatives':
      // Three ascending gold podium bars with diamond apex
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <rect x="6.2" y="13.2" width="3" height="4.4" rx="0.7" fill={GOLD_DEEP} stroke={GOLD_MID} strokeWidth="0.8" />
          <rect x="10.5" y="10.2" width="3" height="7.4" rx="0.7" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="0.8" />
          <rect x="14.8" y="7.2" width="3" height="10.4" rx="0.7" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="0.9" />
          <path d="M16.3 4.6l1 1.2-1 1.2-1-1.2Z" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'Conditionals':
      // Forking gold path (If -> Then)
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M6.5 12h4.2l3.8-4.2h2.8M10.7 12l3.8 4.2h2.8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6.8" cy="12" r="1.4" fill={EMERALD} />
          <circle cx="17.2" cy="7.8" r="1.3" fill={GOLD_LIGHT} />
          <circle cx="17.2" cy="16.2" r="1.3" fill={RUBY_LIGHT} />
        </svg>
      );
    case 'Tenses':
      // Ornate gold hourglass
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M8 6.5h8M8 17.5h8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M8.8 6.5c0 2.6 3.2 4 3.2 5.5s-3.2 2.9-3.2 5.5h6.4c0-2.6-3.2-4-3.2-5.5s3.2-2.9 3.2-5.5Z" fill="#0d3b2e" stroke={GOLD_MID} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M10.2 16h3.6l-1.8-2.2Z" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'Passive Voice':
      // Twin circular gold reversal arrows
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M7.5 10.5a4.8 4.8 0 0 1 8.4-1.5l.6.8" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M16.8 7.5v2.6h-2.6" stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 13.5a4.8 4.8 0 0 1-8.4 1.5l-.6-.8" stroke={EMERALD} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.2 16.5v-2.6h2.6" stroke={EMERALD} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Modals':
      // Gold padlock / key emblem
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <circle cx="9.2" cy="12" r="2.7" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <path d="M12 12h6M15.4 12v2.4M17.5 12v2" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'Prepositions':
      // Gold compass pin over emerald diamond
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M12 17.8s4.4-4 4.4-7.4a4.4 4.4 0 1 0-8.8 0c0 3.4 4.4 7.4 4.4 7.4Z" fill={EMERALD_DARK} stroke={GOLD_LIGHT} strokeWidth="1.4" />
          <circle cx="12" cy="10.4" r="1.7" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'Articles':
      // Embossed "A / The" gilded monograph plaque
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <rect x="6.8" y="6.2" width="10.4" height="11.6" rx="1.6" fill="#0c362a" stroke={GOLD_LIGHT} strokeWidth="1.3" />
          <path d="M9.4 10h5.2M9.4 13h5.2M9.4 15.4h3.2" stroke={GOLD_LIGHT} strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="14.2" cy="15.4" r="1" fill={EMERALD} />
        </svg>
      );
    case 'Phrasal Verbs':
      // Two snapping gold puzzle tabs
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M6.5 9.2h4.2v1.4a1.4 1.4 0 1 1 0 2.8v1.4H6.5V9.2Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
          <path d="M13.3 9.2h4.2v5.6h-4.2v-1.4a1.4 1.4 0 1 0 0-2.8V9.2Z" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'Reported Speech':
      // Gold quotation bubble
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M6.8 8.2a2 2 0 0 1 2-1.8h6.4a2 2 0 0 1 2 1.8v5.2a2 2 0 0 1-2 1.8h-3.8l-2.6 2.2v-2.2H8.8a2 2 0 0 1-2-1.8V8.2Z" fill="#0c362a" stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9.8 10.6h4.4M9.8 13h2.8" stroke={EMERALD} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'Relative Clauses':
      // Gold chain link clasp
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M10.4 14.4 8.8 16a2.4 2.4 0 0 1-3.4-3.4l2.1-2.1a2.4 2.4 0 0 1 3.4 0" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M13.6 9.6 15.2 8a2.4 2.4 0 0 1 3.4 3.4l-2.1 2.1a2.4 2.4 0 0 1-3.4 0" stroke={EMERALD} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M10 14l4-4" stroke={GOLD_MID} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'Gerunds and Infinitives':
      // Gold target reticle with emerald bullseye
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <circle cx="12" cy="12" r="5.6" stroke={GOLD_LIGHT} strokeWidth="1.3" />
          <circle cx="12" cy="12" r="2.7" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1" />
          <path d="M12 4.6v2M12 17.4v2M4.6 12h2M17.4 12h2" stroke={GOLD_MID} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'Subject-Verb Agreement':
    default:
      // Classical gold Ionic columns in harmony
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.3" />
          <path d="M6.4 9.2 12 6l5.6 3.2H6.4Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
          <path d="M8.2 9.6v6.2M12 9.6v6.2M15.8 9.6v6.2M6.4 16.4h11.2" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
};

/* ============================================================================
 * 3. WHEEL OF FORTUNE SLICE ICONS (all 10 slices)
 * ========================================================================== */

/** Maps Wheel of Fortune slice IDs to their matching custom power-up medallion when applicable. */
export const WHEEL_SLICE_POWERUP_MAP: Partial<Record<string, PowerUpKey>> = {
  jackpot: 'JACKPOT',
  shield: 'SHIELD',
  freeze: 'SUB_ZERO',
  safety_net: 'SAFETY_NET',
  silenced: 'SILENCER',
  bounty: 'BOUNTY_HUNTER',
  bet_cap: 'BET_CAP',
  forced_charity: 'GENEROUS',
  house_tax: 'TAXMAN',
  lucky_refund: 'SAVINGS_ACCOUNT',
};

/** Returns the static WebP medallion path for any wheel slice (all 10 map to a crisp medallion). */
export function wheelSliceMedallionSrc(sliceId: string): string | undefined {
  const key = WHEEL_SLICE_POWERUP_MAP[sliceId];
  return key ? POWERUP_ART[key] : undefined;
}

export const WheelSliceIcon: React.FC<{
  sliceId: string;
  size?: PowerUpIconSize;
  sheen?: boolean;
  className?: string;
}> = ({ sliceId, size = 'sm', sheen = false, className = '' }) => {
  const key = WHEEL_SLICE_POWERUP_MAP[sliceId];
  if (key) {
    return <PowerUpIcon powerUpKey={key} size={size} sheen={sheen} className={className} />;
  }
  return <GameGlyph name="wheelCrest" className={className || 'w-6 h-6'} />;
};

/* ============================================================================
 * 4. GENERAL GAME UI GLYPHS (all other icons in the game)
 * ========================================================================== */

export type GameGlyphName =
  | 'houseVault'
  | 'crown'
  | 'medal1'
  | 'medal2'
  | 'medal3'
  | 'keyWord'
  | 'streakFlame'
  | 'frostCrystal'
  | 'shieldBadge'
  | 'listening'
  | 'hintBulb'
  | 'mysteryCard'
  | 'deckCards'
  | 'spadeCrest'
  | 'target'
  | 'selfBolt'
  | 'search'
  | 'warning'
  | 'hourglass'
  | 'timerClock'
  | 'pause'
  | 'lock'
  | 'bankrupt'
  | 'fortune'
  | 'misfortune'
  | 'wheelCrest'
  | 'topicBook'
  | 'levelBars'
  | 'themeMask'
  | 'aiSpark'
  | 'offlineDisk'
  | 'rosters'
  | 'reports'
  | 'sentenceBank'
  | 'phoneDevice'
  | 'randomDice'
  | 'personFallback';

export const GameGlyph: React.FC<{ name: GameGlyphName; className?: string }> = ({
  name,
  className = 'w-5 h-5',
}) => {
  const wrap = `inline-block shrink-0 ${className}`;
  switch (name) {
    case 'houseVault':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#1e0b12" stroke={GOLD_MID} strokeWidth="1.5" />
          <path d="M5.8 9.2 12 5.4l6.2 3.8H5.8Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
          <path d="M8 9.6v6.4M12 9.6v6.4M16 9.6v6.4M5.6 16.8h12.8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="7.5" r="0.9" fill={RUBY} />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M4.2 17.5 3 8.2l5 3.6L12 5.5l4 6.3 5-3.6-1.2 9.3H4.2Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M4.5 19.6h15" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="13.5" r="1.4" fill={EMERALD} />
          <circle cx="7.4" cy="14.5" r="1" fill={RUBY} />
          <circle cx="16.6" cy="14.5" r="1" fill={RUBY} />
        </svg>
      );
    case 'medal1':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M8.5 3.5h7l-1.6 5.2h-3.8L8.5 3.5Z" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinejoin="round" />
          <circle cx="12" cy="14.2" r="6.2" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.5" />
          <text x="12" y="17.2" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1c1204">1</text>
        </svg>
      );
    case 'medal2':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M8.5 3.5h7l-1.6 5.2h-3.8L8.5 3.5Z" fill="#2563eb" stroke="#e2e8f0" strokeWidth="1" strokeLinejoin="round" />
          <circle cx="12" cy="14.2" r="6.2" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="1.5" />
          <text x="12" y="17.2" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#0f172a">2</text>
        </svg>
      );
    case 'medal3':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M8.5 3.5h7l-1.6 5.2h-3.8L8.5 3.5Z" fill={RUBY} stroke="#fed7aa" strokeWidth="1" strokeLinejoin="round" />
          <circle cx="12" cy="14.2" r="6.2" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
          <text x="12" y="17.2" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#291202">3</text>
        </svg>
      );
    case 'keyWord':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="8" cy="12" r="4" fill={EMERALD_DARK} stroke={GOLD_LIGHT} strokeWidth="1.8" />
          <circle cx="8" cy="12" r="1.2" fill={GOLD_LIGHT} />
          <path d="M12 12h8.5M16.8 12v3.2M19.8 12v2.4" stroke={GOLD_LIGHT} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'streakFlame':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12.4 2.8c.5 3.2-2.2 5.2-2.2 7.8 0 1.4.9 2.3 2 2.3 1.5 0 2.5-1.4 2.4-3.6 2.8 1.8 4.4 4.4 4.4 7.1a7 7 0 0 1-14 0c0-3.5 2.5-6.6 5.2-9.2.9-.9 1.9-2.2 2.2-4.4Z" fill="#f97316" stroke={GOLD_LIGHT} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M12 13.2c1.4 1.2 2.4 2.5 2.4 4.1a2.4 2.4 0 1 1-4.8 0c0-1.6 1-2.9 2.4-4.1Z" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'frostCrystal':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" stroke={ICE_LIGHT} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M9.6 5.2 12 7.4l2.4-2.2M9.6 18.8 12 16.6l2.4 2.2" stroke={ICE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.2" fill={ICE} stroke={IVORY} strokeWidth="1" />
        </svg>
      );
    case 'shieldBadge':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3.2 19 6v5.8c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-2.8Z" fill={EMERALD_DARK} stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 6.8 15.6 8.3v3.3c0 2.6-1.5 4.4-3.6 5.4-2.1-1-3.6-2.8-3.6-5.4V8.3L12 6.8Z" fill={EMERALD} opacity="0.65" />
          <path d="M9.6 11.9 11.3 13.6 14.8 9.8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'listening':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M5 13.5v-1.2a7 7 0 0 1 14 0v1.2" stroke={GOLD_LIGHT} strokeWidth="1.9" strokeLinecap="round" />
          <rect x="3.8" y="12.8" width="3.8" height="6.4" rx="1.6" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.1" />
          <rect x="16.4" y="12.8" width="3.8" height="6.4" rx="1.6" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.1" />
          <path d="M9.6 14.4c.7-.8 1.5-1.2 2.4-1.2s1.7.4 2.4 1.2M10.8 16.5c.4-.4.8-.6 1.2-.6s.8.2 1.2.6" stroke={EMERALD} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'hintBulb':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3.8a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.2 2.2h4.8c.1-.8.5-1.6 1.2-2.2A6 6 0 0 0 12 3.8Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9.8 19.2h4.4M10.6 21h2.8" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 7.5v3.5M10.4 9.5h3.2" stroke={IVORY} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'mysteryCard':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="5" y="3.2" width="14" height="17.6" rx="2.2" fill="#082f24" stroke={GOLD_LIGHT} strokeWidth="1.5" />
          <rect x="7.4" y="5.6" width="9.2" height="12.8" rx="1.2" stroke={GOLD_MID} strokeWidth="1" strokeDasharray="2 1.5" />
          <path d="M12 8.2 14.5 12 12 15.8 9.5 12Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1" />
        </svg>
      );
    case 'deckCards':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="4" y="5.2" width="11.5" height="15" rx="2" transform="rotate(-8 4 5.2)" fill="#0c362a" stroke={GOLD_MID} strokeWidth="1.3" />
          <rect x="8.8" y="4.2" width="11.5" height="15" rx="2" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.5" />
          <path d="M14.5 8.2c-1.4 1.8-2.6 2.8-2.6 4.1a1.6 1.6 0 0 0 2.6 1.2 1.6 1.6 0 0 0 2.6-1.2c0-1.3-1.2-2.3-2.6-4.1Zm0 5.4v2" fill={GOLD_LIGHT} stroke={GOLD_LIGHT} strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
    case 'spadeCrest':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10.2" fill="#06221a" stroke={GOLD_MID} strokeWidth="1.4" />
          <path d="M12 6.2c-2.6 3.1-4.8 4.8-4.8 7.1a2.7 2.7 0 0 0 4.8 1.7 2.7 2.7 0 0 0 4.8-1.7c0-2.3-2.2-4-4.8-7.1Z" fill={GOLD_LIGHT} />
          <path d="M12 14.8v3.1M10 17.9h4" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'target':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8.2" stroke={RUBY_LIGHT} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="4.5" stroke={GOLD_LIGHT} strokeWidth="1.4" />
          <circle cx="12" cy="12" r="1.8" fill={RUBY} />
          <path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3" stroke={GOLD_MID} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'selfBolt':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M13.5 3.2 5.8 13h5.4l-.8 7.8L18.2 11h-5.4l.7-7.8Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      );
    case 'search':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="10.8" cy="10.8" r="6.2" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.8" />
          <path d="M15.4 15.4 20 20" stroke={GOLD_MID} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8.5 9.2a2.8 2.8 0 0 1 3.6-1" stroke={EMERALD} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'warning':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3.8 20.8 19.2H3.2L12 3.8Z" fill="#451a03" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M12 9.4v4.4" stroke={GOLD_LIGHT} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="12" cy="16.4" r="1.1" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'hourglass':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M6.8 4.2h10.4M6.8 19.8h10.4" stroke={GOLD_LIGHT} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 4.2c0 3.8 4 5.4 4 7.8s-4 4-4 7.8h8c0-3.8-4-5.4-4-7.8s4-4 4-7.8Z" fill="#07271e" stroke={GOLD_MID} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9.6 18h4.8L12 15l-2.4 3Z" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'timerClock':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M9.5 3h5M12 3v2.5" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="12" cy="13.2" r="7.4" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <path d="M12 9.2v4l2.8 1.6" stroke={EMERALD} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'pause':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="6.5" y="5" width="4" height="14" rx="1.2" fill={GOLD_LIGHT} />
          <rect x="13.5" y="5" width="4" height="14" rx="1.2" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'lock':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" stroke={GOLD_LIGHT} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="5.5" y="10.5" width="13" height="9.5" rx="2" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.3" />
          <circle cx="12" cy="15.2" r="1.4" fill="#1c1204" />
        </svg>
      );
    case 'bankrupt':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#2c0b14" stroke={RUBY_LIGHT} strokeWidth="1.6" />
          <path d="M12 6.8v10.4M9.4 9.5c0-1.1 1.1-1.9 2.6-1.9s2.6.8 2.6 1.9-1 1.7-2.6 2-2.6.9-2.6 2.1 1.1 2 2.6 2 2.6-.9 2.6-2" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.2 17.8 17.8 6.2" stroke={RUBY} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'fortune':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 2.8 14.2 9.8 21.2 12 14.2 14.2 12 21.2 9.8 14.2 2.8 12 9.8 9.8Z" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'misfortune':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3.5c4.4 0 7.5 3 7.5 6.8 0 2.5-1.2 4.3-2.8 5.4V18a1.5 1.5 0 0 1-1.5 1.5H8.8A1.5 1.5 0 0 1 7.3 18v-2.3C5.7 14.6 4.5 12.8 4.5 10.3 4.5 6.5 7.6 3.5 12 3.5Z" fill="#2c0b14" stroke={RUBY_LIGHT} strokeWidth="1.5" />
          <circle cx="9.4" cy="10.6" r="1.4" fill={RUBY} />
          <circle cx="14.6" cy="10.6" r="1.4" fill={RUBY} />
          <path d="M10 16.2v2.4M12 16.2v2.4M14 16.2v2.4" stroke={GOLD_LIGHT} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'wheelCrest':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <circle cx="12" cy="12" r="6.4" stroke={GOLD_MID} strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M12 2.8v18.4M2.8 12h18.4M5.5 5.5l13 13M18.5 5.5l-13 13" stroke={GOLD_MID} strokeWidth="1.1" opacity="0.85" />
          <circle cx="12" cy="12" r="2.8" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1.3" />
        </svg>
      );
    case 'topicBook':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M4.5 6.2a2.4 2.4 0 0 1 2.4-2.2H12v15.4H6.9a2.4 2.4 0 0 0-2.4 1.6V6.2Z" fill="#082f24" stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M19.5 6.2a2.4 2.4 0 0 0-2.4-2.2H12v15.4h5.1a2.4 2.4 0 0 1 2.4 1.6V6.2Z" fill="#0b3b2d" stroke={GOLD_LIGHT} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M7.5 8.5h2.4M14.1 8.5h2.4M7.5 11.8h2.4M14.1 11.8h2.4" stroke={EMERALD} strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'levelBars':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="4.5" y="13.5" width="3.8" height="6.5" rx="1" fill={GOLD_DEEP} stroke={GOLD_MID} strokeWidth="1.1" />
          <rect x="10.1" y="9.2" width="3.8" height="10.8" rx="1" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.1" />
          <rect x="15.7" y="4.5" width="3.8" height="15.5" rx="1" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="1.1" />
        </svg>
      );
    case 'themeMask':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M4.2 8.8c2.2-1.8 5.2-2.2 7.8-1 2.6-1.2 5.6-.8 7.8 1l-.8 4.4c-.6 3-3.2 4.6-5.8 3.6L12 16l-1.2.8c-2.6 1-5.2-.6-5.8-3.6l-.8-4.4Z" fill="#082f24" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinejoin="round" />
          <ellipse cx="8.8" cy="11.6" rx="1.8" ry="1.1" fill={GOLD_LIGHT} />
          <ellipse cx="15.2" cy="11.6" rx="1.8" ry="1.1" fill={GOLD_LIGHT} />
          <path d="M12 6.8l1-1.6-1-1.4-1 1.4Z" fill={EMERALD} />
        </svg>
      );
    case 'aiSpark':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M12 3 14.3 9.7 21 12 14.3 14.3 12 21 9.7 14.3 3 12 9.7 9.7Z" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="18.2" cy="5.8" r="1.4" fill={EMERALD} />
        </svg>
      );
    case 'offlineDisk':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.4" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.5" />
          <rect x="7.8" y="4.5" width="8.4" height="5.2" rx="0.8" fill={GOLD_MID} />
          <rect x="7.8" y="13" width="8.4" height="6.5" rx="0.8" fill="#0d3b2e" stroke={GOLD_MID} strokeWidth="1" />
        </svg>
      );
    case 'rosters':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="9.2" cy="8.5" r="3" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.3" />
          <circle cx="15.6" cy="9.4" r="2.4" fill={EMERALD_DARK} stroke={GOLD_LIGHT} strokeWidth="1.2" />
          <path d="M4.2 18.6c.4-3 2.6-4.8 5-4.8s4.6 1.8 5 4.8" stroke={GOLD_LIGHT} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M14.2 14.4c2.1.2 4 1.6 4.6 4.2" stroke={EMERALD} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'reports':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <path d="M6.2 4h9.2l2.8 2.8V20H6.2V4Z" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 10.5h6M9 14h6M9 17.2h3.8" stroke={GOLD_MID} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="14.5" cy="17.2" r="1.2" fill={EMERALD} />
        </svg>
      );
    case 'sentenceBank':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.8" rx="7" ry="2.8" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.3" />
          <path d="M5 6.8v5.2c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.8" stroke={GOLD_LIGHT} strokeWidth="1.4" />
          <path d="M5 12v5.2c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V12" stroke={GOLD_MID} strokeWidth="1.4" />
        </svg>
      );
    case 'phoneDevice':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.4" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <path d="M10.2 5.4h3.6" stroke={GOLD_MID} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="12" cy="18.2" r="1.1" fill={GOLD_LIGHT} />
          <path d="M12 9.4 14 11.8 12 14.2 10 11.8Z" fill={EMERALD} stroke={GOLD_LIGHT} strokeWidth="0.9" />
        </svg>
      );
    case 'randomDice':
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" fill="#07271e" stroke={GOLD_LIGHT} strokeWidth="1.6" />
          <circle cx="8.8" cy="8.8" r="1.3" fill={GOLD_LIGHT} />
          <circle cx="15.2" cy="8.8" r="1.3" fill={GOLD_LIGHT} />
          <circle cx="12" cy="12" r="1.4" fill={EMERALD} />
          <circle cx="8.8" cy="15.2" r="1.3" fill={GOLD_LIGHT} />
          <circle cx="15.2" cy="15.2" r="1.3" fill={GOLD_LIGHT} />
        </svg>
      );
    case 'personFallback':
    default:
      return (
        <svg viewBox="0 0 24 24" className={wrap} fill="none" aria-hidden="true">
          <circle cx="12" cy="8.5" r="3.6" fill={GOLD_MID} stroke={GOLD_LIGHT} strokeWidth="1.4" />
          <path d="M5.5 19.2c.8-3.4 3.4-5.4 6.5-5.4s5.7 2 6.5 5.4" stroke={GOLD_LIGHT} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
  }
};
