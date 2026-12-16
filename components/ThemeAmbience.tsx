import React, { useMemo } from 'react';

interface ThemeAmbienceProps {
  theme: string;
  calmMode?: boolean;
}

type ThemeMood = 'fantasy' | 'scifi' | 'popculture' | 'history' | 'tech' | 'business' | 'everyday';

function resolveThemeMood(theme: string): ThemeMood {
  const lower = (theme || '').toLowerCase();
  if (lower.includes('fantasy') || lower.includes('magic') || lower.includes('dragon')) return 'fantasy';
  if (lower.includes('sci-fi') || lower.includes('space') || lower.includes('future')) return 'scifi';
  if (lower.includes('pop culture') || lower.includes('movie') || lower.includes('music')) return 'popculture';
  if (lower.includes('history') || lower.includes('ancient')) return 'history';
  if (lower.includes('tech') || lower.includes('cyber')) return 'tech';
  if (lower.includes('business') || lower.includes('finance')) return 'business';
  return 'everyday';
}

/** Per-theme corner filigree SVG (top-left orientation, mirrored cleanly into all 4 outer viewport corners). */
const CornerOrnament: React.FC<{ mood: ThemeMood; className: string }> = ({ mood, className }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none absolute w-24 h-24 sm:w-32 sm:h-32 text-gc-gold opacity-[0.22] dark:opacity-[0.2] transition-opacity duration-gc-slow ${className}`}
  >
    {/* Outer luxury mitered border common to all themes */}
    <path d="M12 108V12H108" stroke="currentColor" strokeWidth="1.5" />
    <path d="M20 90V20H90" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />

    {mood === 'everyday' && (
      <>
        <path d="M20 20L36 20L20 36Z" fill="currentColor" fillOpacity="0.2" />
        <path d="M36 20L42 14L48 20L42 26Z" stroke="currentColor" strokeWidth="1.1" />
        <path d="M20 36L14 42L20 48L26 42Z" stroke="currentColor" strokeWidth="1.1" />
      </>
    )}

    {mood === 'fantasy' && (
      <>
        <path d="M20 44C20 28 28 20 44 20" stroke="currentColor" strokeWidth="1.3" />
        <path d="M26 26C36 26 44 34 44 44" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
        <circle cx="30" cy="30" r="2.5" fill="currentColor" />
      </>
    )}

    {mood === 'scifi' && (
      <>
        <path d="M12 46L26 32L32 26L46 12" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="28" cy="28" r="5" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="28" cy="28" r="1.8" fill="currentColor" />
      </>
    )}

    {mood === 'popculture' && (
      <>
        <path d="M12 12L46 28M12 12L28 46M12 12L40 40" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
        <path d="M34 22L36 26L40 28L36 30L34 34L32 30L28 28L32 26Z" fill="currentColor" />
      </>
    )}

    {mood === 'history' && (
      <>
        <path d="M20 56H32V32H56V20" stroke="currentColor" strokeWidth="1.3" />
        <path d="M26 44H38V26H44" stroke="currentColor" strokeWidth="0.9" opacity="0.7" />
      </>
    )}

    {mood === 'tech' && (
      <>
        <path d="M20 52H30L38 44V34L46 26H58" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="58" cy="26" r="2.4" fill="currentColor" />
        <circle cx="20" cy="52" r="2.4" fill="currentColor" />
      </>
    )}

    {mood === 'business' && (
      <>
        <path d="M20 48H34V34H48V20" stroke="currentColor" strokeWidth="1.4" />
        <rect x="24" y="24" width="8" height="8" stroke="currentColor" strokeWidth="1.1" />
      </>
    )}
  </svg>
);

export const ThemeAmbience: React.FC<ThemeAmbienceProps> = ({ theme, calmMode = false }) => {
  const mood = useMemo(() => resolveThemeMood(theme), [theme]);

  if (calmMode) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-85 dark:opacity-95 transition-opacity duration-gc-slow"
      aria-hidden="true"
    >
      {/* Subtle outer corner filigree frames only (center felt stays completely clear) */}
      <CornerOrnament mood={mood} className="top-2 left-2 sm:top-3 sm:left-3" />
      <CornerOrnament mood={mood} className="top-2 right-2 sm:top-3 sm:right-3 -scale-x-100" />
      <CornerOrnament mood={mood} className="bottom-2 left-2 sm:bottom-3 sm:left-3 -scale-y-100" />
      <CornerOrnament mood={mood} className="bottom-2 right-2 sm:bottom-3 sm:right-3 -scale-x-100 -scale-y-100" />

      {mood === 'popculture' && (
        <>
          <div
            className="absolute -top-24 left-[12%] w-72 h-[38rem] rounded-full blur-3xl opacity-20 dark:opacity-25 animate-pulse"
            style={{
              background: 'radial-gradient(ellipse at top, rgba(253, 224, 71, 0.55), transparent 70%)',
              transform: 'rotate(18deg)',
            }}
          />
          <div
            className="absolute -top-24 right-[12%] w-72 h-[38rem] rounded-full blur-3xl opacity-20 dark:opacity-25 animate-pulse"
            style={{
              background: 'radial-gradient(ellipse at top, rgba(244, 114, 182, 0.45), transparent 70%)',
              transform: 'rotate(-18deg)',
              animationDelay: '1.2s',
            }}
          />
        </>
      )}

      {mood === 'scifi' && (
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[52rem] h-72 rounded-full blur-3xl opacity-20 dark:opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(168, 85, 247, 0.15) 55%, transparent 75%)',
          }}
        />
      )}

      {mood === 'fantasy' && (
        <>
          <div
            className="absolute -top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20 dark:opacity-25"
            style={{
              background: 'radial-gradient(circle, rgba(251, 191, 36, 0.5) 0%, rgba(217, 119, 6, 0.15) 60%, transparent 80%)',
            }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-96 h-80 rounded-full blur-3xl opacity-15 dark:opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(52, 211, 153, 0.35) 0%, transparent 75%)',
            }}
          />
        </>
      )}

      {mood === 'tech' && (
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[48rem] h-64 rounded-full blur-3xl opacity-15 dark:opacity-25"
          style={{
            background: 'radial-gradient(circle, rgba(45, 212, 191, 0.4) 0%, rgba(59, 130, 246, 0.15) 60%, transparent 80%)',
          }}
        />
      )}

      {(mood === 'history' || mood === 'business' || mood === 'everyday') && (
        <div
          className="absolute -top-28 left-1/2 -translate-x-1/2 w-[48rem] h-64 rounded-full blur-3xl opacity-15 dark:opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(241, 207, 114, 0.4) 0%, transparent 75%)',
          }}
        />
      )}
    </div>
  );
};

export default ThemeAmbience;
