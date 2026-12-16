import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PlayerAvatar } from './PlayerAvatar';
import { PowerUpIcon, accentForPowerUp, findPowerUpKeyByName, type PowerUpAccent } from './PowerUpIcon';
import type { PowerUpKey } from '../types';

export interface BroadcastCutInPayload {
  id: string;
  powerUpKey?: PowerUpKey;
  powerUpName: string;
  powerUpIcon: string;
  attackerName: string;
  attackerAvatar: string;
  targetName?: string;
  targetAvatar?: string;
  isBoomerang?: boolean;
  subtitle?: string;
  accent?: PowerUpAccent;
}

interface BroadcastCutInProps {
  cutIn: BroadcastCutInPayload | null;
  onComplete: () => void;
  calmMode?: boolean;
}

const ACCENT_STYLES: Record<PowerUpAccent, {
  bg: string;
  border: string;
  badge: string;
  glow: string;
  ring: string;
  rail: string;
}> = {
  gold: {
    bg: 'from-[#06221a]/96 via-[#2c2108]/96 to-[#06221a]/96',
    border: 'border-[#f1cf72]',
    badge: 'bg-[#f1cf72] text-[#231803]',
    glow: 'shadow-[0_0_64px_rgba(241,207,114,0.38)]',
    ring: 'border-[#f1cf72]/70',
    rail: 'via-[#f1cf72]',
  },
  crimson: {
    bg: 'from-[#1c060c]/96 via-[#4c0d1b]/96 to-[#1c060c]/96',
    border: 'border-rose-400',
    badge: 'bg-rose-400 text-[#26050c]',
    glow: 'shadow-[0_0_64px_rgba(251,113,133,0.4)]',
    ring: 'border-rose-300/70',
    rail: 'via-rose-300',
  },
  cyan: {
    bg: 'from-[#041b26]/96 via-[#0a3c54]/96 to-[#041b26]/96',
    border: 'border-cyan-300',
    badge: 'bg-cyan-300 text-[#041e2b]',
    glow: 'shadow-[0_0_64px_rgba(103,232,249,0.42)]',
    ring: 'border-cyan-200/75',
    rail: 'via-cyan-200',
  },
  emerald: {
    bg: 'from-[#042117]/96 via-[#0c4a32]/96 to-[#042117]/96',
    border: 'border-emerald-300',
    badge: 'bg-emerald-300 text-[#042418]',
    glow: 'shadow-[0_0_64px_rgba(110,231,183,0.38)]',
    ring: 'border-emerald-300/70',
    rail: 'via-emerald-300',
  },
  purple: {
    bg: 'from-[#180929]/96 via-[#35135a]/96 to-[#180929]/96',
    border: 'border-purple-300',
    badge: 'bg-purple-300 text-[#1d0733]',
    glow: 'shadow-[0_0_64px_rgba(216,180,254,0.38)]',
    ring: 'border-purple-300/70',
    rail: 'via-purple-300',
  },
};

export const BroadcastCutIn: React.FC<BroadcastCutInProps> = ({
  cutIn,
  onComplete,
  calmMode = false,
}) => {
  useEffect(() => {
    if (!cutIn) return;
    const duration = calmMode ? 900 : 2100;
    const timer = setTimeout(() => {
      onComplete();
    }, duration);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [cutIn, calmMode, onComplete]);

  if (calmMode) return null;

  const resolvedKey = cutIn?.powerUpKey || findPowerUpKeyByName(cutIn?.powerUpName);
  const accentKey: PowerUpAccent =
    cutIn?.accent ||
    (cutIn?.isBoomerang
      ? 'gold'
      : resolvedKey
        ? accentForPowerUp(resolvedKey)
        : cutIn?.targetName
          ? 'crimson'
          : 'gold');
  const style = ACCENT_STYLES[accentKey];

  return (
    <AnimatePresence>
      {cutIn && (
        <motion.div
          key={cutIn.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onComplete}
          className="fixed inset-0 z-[70] pointer-events-auto flex items-center justify-center overflow-hidden bg-black/50 backdrop-blur-[2px] cursor-pointer select-none"
          role="status"
          aria-live="assertive"
        >
          {/* Luxury Monte Carlo Broadcast Strip */}
          <motion.div
            initial={{ x: '-105%', skewY: -2.2, scale: 0.95 }}
            animate={{ x: '0%', skewY: -2.2, scale: 1 }}
            exit={{ x: '105%', skewY: -2.2, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 290, damping: 27 }}
            className={`w-[110vw] max-w-none py-6 sm:py-8 px-6 bg-gradient-to-r ${style.bg} border-y-[3px] ${style.border} ${style.glow} relative overflow-hidden`}
          >
            {/* Inner brushed-gold hairline rails */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-2 h-px bg-gradient-to-r from-transparent ${style.rail} to-transparent opacity-60`}
            />
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 bottom-2 h-px bg-gradient-to-r from-transparent ${style.rail} to-transparent opacity-60`}
            />

            {/* Animated Specular Sweep */}
            <motion.div
              initial={{ x: '-110%' }}
              animate={{ x: '230%' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-100/20 to-transparent skew-x-[-24deg] pointer-events-none"
            />

            <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-white">
              {/* Attacker / Caster */}
              <motion.div
                initial={{ scale: 0.65, x: -16, opacity: 0 }}
                animate={{ scale: 1, x: 0, opacity: 1 }}
                transition={{ delay: 0.08, type: 'spring', stiffness: 320, damping: 22 }}
                className="flex items-center gap-3"
              >
                <PlayerAvatar
                  value={cutIn.attackerAvatar}
                  size="xl"
                  className="ring-2 ring-gc-gold/80 shadow-lg"
                />
                <div className="text-left">
                  <div className="text-xs sm:text-sm uppercase tracking-[0.18em] text-amber-100/80 font-bold">
                    {cutIn.isBoomerang ? 'Reflected By' : 'Caster'}
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {cutIn.attackerName}
                  </div>
                </div>
              </motion.div>

              {/* Center Power-Up Medallion Plaque */}
              <motion.div
                initial={{ scale: 0.55, rotate: -8, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{ delay: 0.13, type: 'spring', stiffness: 340, damping: 18 }}
                className="relative flex flex-col items-center text-center px-5 py-3 rounded-2xl bg-black/45 border border-white/20 shadow-2xl"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative grid place-items-center">
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.7, opacity: 0.85 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.75, delay: 0.16, ease: 'easeOut' }}
                      className={`pointer-events-none absolute inset-0 rounded-full border-2 ${style.ring}`}
                    />
                    <PowerUpIcon
                      powerUpKey={cutIn.isBoomerang ? 'BOOMERANG' : resolvedKey}
                      fallbackIcon={cutIn.isBoomerang ? '🪃' : cutIn.powerUpIcon}
                      size="xl"
                      sheen
                    />
                  </div>
                  <div className="text-left">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-black uppercase tracking-[0.14em] ${style.badge}`}>
                      {cutIn.isBoomerang ? 'Boomerang Trap!' : 'Power-Up Play'}
                    </span>
                    <div className="font-logo text-xl sm:text-2xl font-bold uppercase tracking-[0.06em] text-white mt-1">
                      {cutIn.powerUpName}
                    </div>
                  </div>
                </div>
                {cutIn.subtitle && (
                  <div className="mt-2 text-xs sm:text-sm font-semibold text-white/90 max-w-md">
                    {cutIn.subtitle}
                  </div>
                )}
              </motion.div>

              {/* Target (if targeted) */}
              {cutIn.targetName && (
                <motion.div
                  initial={{ scale: 0.65, x: 16, opacity: 0 }}
                  animate={{ scale: 1, x: 0, opacity: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 320, damping: 22 }}
                  className="flex items-center gap-3"
                >
                  <div className="text-2xl sm:text-3xl font-black text-gc-gold/90" aria-hidden="true">
                    ➔
                  </div>
                  <PlayerAvatar
                    value={cutIn.targetAvatar || '🎯'}
                    size="xl"
                    className="ring-2 ring-rose-300/85 shadow-lg"
                  />
                  <div className="text-left">
                    <div className="text-xs sm:text-sm uppercase tracking-[0.18em] text-rose-200 font-bold">
                      {cutIn.isBoomerang ? 'Backfired On' : 'Target'}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                      {cutIn.targetName}
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BroadcastCutIn;
