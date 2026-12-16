import React, { useState } from 'react';
import { POWER_UPS } from '../constants';
import type { PowerUpKey } from '../types';

export type PowerUpIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type PowerUpAccent = 'gold' | 'crimson' | 'cyan' | 'emerald' | 'purple';

/**
 * Static pre-generated luxury casino medallion art for all 40 power-ups.
 * Replace any `/powerups/<key>.webp` file in `public/powerups/` to swap art with zero code changes.
 */
export const POWERUP_ART: Record<PowerUpKey, string> = {
  JACKPOT: '/powerups/jackpot.webp',
  SAFETY_NET: '/powerups/safety_net.webp',
  SHIELD: '/powerups/shield.webp',
  THE_WHEEL: '/powerups/the_wheel.webp',
  GENEROUS: '/powerups/generous.webp',
  BLESSING: '/powerups/blessing.webp',
  BOUNTY_HUNTER: '/powerups/bounty_hunter.webp',
  GUARDIAN_ANGEL: '/powerups/guardian_angel.webp',
  POWER_SURGE: '/powerups/power_surge.webp',
  SAVINGS_ACCOUNT: '/powerups/savings_account.webp',
  SECOND_CHANCE: '/powerups/second_chance.webp',
  TEACHERS_PET: '/powerups/teachers_pet.webp',
  CORRECTION_BOUNTY: '/powerups/correction_bounty.webp',
  CROWD_SURFER: '/powerups/crowd_surfer.webp',
  DOUBLE_OR_NOTHING: '/powerups/double_or_nothing.webp',
  SPLIT_BET: '/powerups/split_bet.webp',
  GRAMMAR_GOGGLES: '/powerups/grammar_goggles.webp',
  SCALPEL: '/powerups/scalpel.webp',
  IMMUNITY_IDOL: '/powerups/immunity_idol.webp',
  AUDIENCE_POLL: '/powerups/audience_poll.webp',
  SNOWBALL: '/powerups/snowball.webp',
  UNDERDOG: '/powerups/underdog.webp',
  SCAVENGER: '/powerups/scavenger.webp',
  LONE_WOLF: '/powerups/lone_wolf.webp',
  BOOMERANG: '/powerups/boomerang.webp',
  ROBIN_HOOD: '/powerups/robin_hood.webp',
  THE_TITHE: '/powerups/the_tithe.webp',
  BET_CAP: '/powerups/bet_cap.webp',
  HALF_BAKED: '/powerups/half_baked.webp',
  SUB_ZERO: '/powerups/sub_zero.webp',
  CRUCIO: '/powerups/crucio.webp',
  THE_PUNISHER: '/powerups/the_punisher.webp',
  SILENCER: '/powerups/silencer.webp',
  SWAP: '/powerups/swap.webp',
  PEEKABOO: '/powerups/peekaboo.webp',
  COPYCAT: '/powerups/copycat.webp',
  TAXMAN: '/powerups/taxman.webp',
  BLOOD_PACT: '/powerups/blood_pact.webp',
  HIGH_ROLLER: '/powerups/high_roller.webp',
  PICKPOCKET: '/powerups/pickpocket.webp',
};

/** Backwards-compatible alias pointing to the full 40-card medallion map. */
export const CLASSIC_POWERUP_ART: Partial<Record<PowerUpKey, string>> = POWERUP_ART;

const SIZE_MAP: Record<PowerUpIconSize, { box: string; img: number; emoji: string; rim: string }> = {
  xs: { box: 'w-[22px] h-[22px]', img: 22, emoji: 'text-[14px]', rim: 'ring-1' },
  sm: { box: 'w-7 h-7', img: 28, emoji: 'text-[17px]', rim: 'ring-1' },
  md: { box: 'w-9 h-9', img: 36, emoji: 'text-[20px]', rim: 'ring-[1.5px]' },
  lg: { box: 'w-14 h-14', img: 56, emoji: 'text-[34px]', rim: 'ring-2' },
  xl: { box: 'w-[76px] h-[76px]', img: 76, emoji: 'text-[46px]', rim: 'ring-2' },
};

const RIM_COLOR: Record<PowerUpAccent, string> = {
  gold: 'ring-gc-gold/75',
  emerald: 'ring-emerald-400/75',
  crimson: 'ring-rose-400/75',
  cyan: 'ring-cyan-300/80',
  purple: 'ring-purple-400/75',
};

/** Maps any power-up key to its broadcast energy palette. */
export function accentForPowerUp(key?: PowerUpKey): PowerUpAccent {
  if (!key) return 'gold';
  if (key === 'SUB_ZERO') return 'cyan';
  if (
    key === 'SHIELD' ||
    key === 'IMMUNITY_IDOL' ||
    key === 'SAFETY_NET' ||
    key === 'GUARDIAN_ANGEL' ||
    key === 'SECOND_CHANCE' ||
    key === 'GRAMMAR_GOGGLES' ||
    key === 'SCALPEL' ||
    key === 'TEACHERS_PET' ||
    key === 'BLESSING'
  ) {
    return 'emerald';
  }
  if (
    key === 'BET_CAP' ||
    key === 'TAXMAN' ||
    key === 'THE_TITHE' ||
    key === 'SILENCER' ||
    key === 'CRUCIO' ||
    key === 'HIGH_ROLLER' ||
    key === 'SWAP' ||
    key === 'PICKPOCKET'
  ) {
    return 'crimson';
  }
  if (key === 'BOOMERANG' || key === 'PEEKABOO' || key === 'COPYCAT' || key === 'BLOOD_PACT' || key === 'THE_WHEEL') {
    return 'purple';
  }
  return 'gold';
}

/** Finds a power-up key from its display name (for legacy payloads that only pass title/icon). */
export function findPowerUpKeyByName(name?: string): PowerUpKey | undefined {
  if (!name) return undefined;
  const lower = name.trim().toLowerCase();
  return (Object.keys(POWER_UPS) as PowerUpKey[]).find(
    k => POWER_UPS[k].name.toLowerCase() === lower || lower.includes(POWER_UPS[k].name.toLowerCase()),
  );
}

export interface PowerUpIconProps {
  powerUpKey?: PowerUpKey;
  /** Fallback emoji when no custom art exists or if the image fails to load. */
  fallbackIcon?: string;
  size?: PowerUpIconSize;
  /** Adds a subtle metallic sheen sweep on hover or hero displays. */
  sheen?: boolean;
  className?: string;
}

export const PowerUpIcon: React.FC<PowerUpIconProps> = ({
  powerUpKey,
  fallbackIcon,
  size = 'md',
  sheen = false,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const artSrc = powerUpKey ? CLASSIC_POWERUP_ART[powerUpKey] : undefined;
  const spec = SIZE_MAP[size];
  const emoji = fallbackIcon || (powerUpKey ? POWER_UPS[powerUpKey]?.icon : '✨') || '✨';
  const accent = accentForPowerUp(powerUpKey);

  if (artSrc && !imgFailed) {
    return (
      <span
        className={`relative inline-grid place-items-center shrink-0 rounded-full overflow-hidden bg-[#06221a] ${spec.box} ${spec.rim} ${RIM_COLOR[accent]} shadow-[0_2px_8px_rgba(0,0,0,0.32)] select-none ${className}`}
        aria-hidden="true"
      >
        <img
          src={artSrc}
          alt=""
          width={spec.img}
          height={spec.img}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover scale-[1.03]"
        />
        {sheen && (
          <span className="gc-medallion-sheen pointer-events-none absolute inset-0" />
        )}
      </span>
    );
  }

  return (
    <span
      className={`inline-grid place-items-center shrink-0 leading-none select-none ${spec.emoji} ${className}`}
      aria-hidden="true"
    >
      {emoji}
    </span>
  );
};

export default PowerUpIcon;
