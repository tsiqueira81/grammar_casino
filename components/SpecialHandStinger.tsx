import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SPECIAL_HAND_INFO, type SpecialHand } from '../game/specialHands';
import { SpecialHandCrest, SPECIAL_HAND_ACCENT } from './SpecialHandCrest';

export interface SpecialHandStingerProps {
  hand: SpecialHand | null;
  roundKey: number;
  calmMode?: boolean;
  onDismiss: () => void;
}

/**
 * Projector-only kinetic broadcast stinger for Special Hands.
 * Preserves `data-testid="special-hand-card"` and `role="status"`,
 * click/Escape to dismiss immediately, and collapses to a calm static card in Calm mode.
 */
export const SpecialHandStinger: React.FC<SpecialHandStingerProps> = ({
  hand,
  roundKey,
  calmMode = false,
  onDismiss,
}) => {
  useEffect(() => {
    if (!hand) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hand, onDismiss]);

  if (!hand) return null;

  const info = SPECIAL_HAND_INFO[hand];
  const accent = SPECIAL_HAND_ACCENT[hand];
  const multiplierBadge = info.multiplier > 1 ? `${info.multiplier}× Payout` : null;

  if (calmMode) {
    return (
      <div
        className="fixed inset-0 z-[60] pointer-events-auto grid place-items-center p-4"
        role="status"
        data-testid="special-hand-card"
        onClick={onDismiss}
      >
        <div className={`gc-panel rounded-gc-lg px-8 py-6 text-center shadow-gc-2 border-2 ${accent.ring} max-w-lg`}>
          <div className="flex justify-center">
            <SpecialHandCrest hand={hand} size="lg" />
          </div>
          {multiplierBadge && (
            <span className={`mt-3 inline-block px-3 py-0.5 rounded-full text-gc-cap font-extrabold uppercase tracking-widest ${accent.tag}`}>
              {multiplierBadge}
            </span>
          )}
          <p className="mt-2 font-logo text-[36px] sm:text-[42px] leading-tight font-bold text-gc-gold">
            {info.title}
          </p>
          <p className="mt-1.5 text-gc-lead font-semibold text-gc-ink">{info.rule}</p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        key={`${hand}-${roundKey}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onDismiss}
        className="fixed inset-0 z-[60] pointer-events-auto grid place-items-center p-4 bg-black/40 backdrop-blur-[2px] cursor-pointer select-none overflow-hidden"
        role="status"
        data-testid="special-hand-card"
      >
        {/* Horizontal brushed-gold broadcast light rails */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.9 }}
          exit={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-[118px] h-[2px] bg-gradient-to-r from-transparent via-gc-gold to-transparent"
        />
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 0.9 }}
          exit={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 top-1/2 translate-y-[118px] h-[2px] bg-gradient-to-r from-transparent via-gc-gold to-transparent"
        />

        {/* Center broadcast plaque */}
        <motion.div
          initial={{ scale: 0.78, y: 14, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: -8, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`relative gc-panel rounded-gc-lg px-9 py-7 text-center shadow-gc-2 border-2 ${accent.ring} max-w-xl w-full overflow-hidden`}
        >
          {/* Specular diagonal gold foil sweep */}
          <motion.span
            aria-hidden="true"
            initial={{ x: '-130%' }}
            animate={{ x: '230%' }}
            transition={{ duration: 0.95, delay: 0.12, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-gc-gold/25 to-transparent skew-x-[-22deg]"
          />

          {/* Decorative brass corner ticks */}
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-gc-gold/70 rounded-tl-[4px]" />
          <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-gc-gold/70 rounded-tr-[4px]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-gc-gold/70 rounded-bl-[4px]" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-gc-gold/70 rounded-br-[4px]" />

          <motion.div
            initial={{ scale: 0.55, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 0.08, type: 'spring', stiffness: 360, damping: 18 }}
            className="flex justify-center"
          >
            <SpecialHandCrest hand={hand} size="lg" className="drop-shadow-[0_4px_14px_rgba(241,207,114,0.35)]" />
          </motion.div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-gc-cap font-extrabold uppercase tracking-[0.2em] text-gc-quiet">
              Special Hand
            </span>
            {multiplierBadge && (
              <span className={`px-2.5 py-0.5 rounded-full text-gc-cap font-black uppercase tracking-wider ${accent.tag}`}>
                {multiplierBadge}
              </span>
            )}
          </div>

          <motion.p
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.14, duration: 0.28 }}
            className="mt-1.5 font-logo text-[36px] sm:text-[44px] leading-tight font-bold text-gc-gold tracking-[0.03em]"
          >
            {info.title}
          </motion.p>

          <motion.p
            initial={{ y: 6, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.28 }}
            className="mt-1.5 text-gc-lead font-semibold text-gc-ink text-balance"
          >
            {info.rule}
          </motion.p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SpecialHandStinger;
