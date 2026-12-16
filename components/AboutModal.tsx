import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import Modal from './Modal';
import { CrownSpadeCrest } from './CasinoTitle';
import { APP_CREATOR, APP_RELEASE_YEAR, APP_SEMVER } from '../utils/appMeta';
import { SoundEffect } from '../types';

export interface AboutModalProps {
  onClose: () => void;
  playSound?: (sound: SoundEffect) => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ onClose, playSound }) => {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <Modal
      title="About Grammar Casino"
      onClose={onClose}
      playSound={playSound}
      maxWidth="max-w-lg"
    >
      <div className="space-y-6">
        {/* Emblem, brushed-gold wordmark, and clean unboxed version metadata */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center pt-1"
        >
          <CrownSpadeCrest
            idPrefix="gc-about-crest"
            className="w-14 h-11 mb-2.5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.32)]"
          />

          <p className="font-logo gc-title-foil-compact font-bold text-[26px] sm:text-[30px] tracking-[0.11em] uppercase leading-none m-0">
            <span className="text-[1.12em]">G</span>rammar{' '}
            <span className="text-[1.12em]">C</span>asino
          </p>

          {/* Subtle Art Deco brass rule */}
          <div aria-hidden="true" className="mt-3 flex items-center justify-center gap-2 w-48">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gc-gold/75" />
            <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5 text-gc-gold shrink-0">
              <path d="M6 1L11 6L6 11L1 6Z" fill="currentColor" opacity="0.9" />
            </svg>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gc-gold/75" />
          </div>

          <p
            data-testid="about-version"
            className="mt-3 text-gc-small text-gc-quiet tabular-nums flex items-center justify-center gap-2"
          >
            <span>Version {APP_SEMVER}</span>
            <span aria-hidden="true">·</span>
            <span>{APP_RELEASE_YEAR}</span>
          </p>
        </motion.div>

        {/* Creator signature section */}
        <section
          aria-labelledby="about-creator-label"
          className="border-y border-gc-line/[0.12] py-4 text-center"
        >
          <p id="about-creator-label" className="text-gc-small text-gc-quiet mb-1">
            Created by
          </p>
          <p className="font-sentence text-[24px] sm:text-[26px] font-bold leading-snug text-gc-ink">
            {APP_CREATOR.name}
          </p>
          <p className="text-gc-small text-gc-gold font-semibold mt-0.5">
            {APP_CREATOR.role}
          </p>
        </section>

        {/* Short classroom mission description */}
        <section aria-label="Classroom mission" className="space-y-2.5 text-left">
          <p className="text-gc-body text-gc-ink leading-relaxed">
            Grammar Casino is built for real English classrooms—turning grammar review into a
            lively, collaborative table game where students wager play money on sentences across
            CEFR levels A1 to C2.
          </p>
          <p className="text-gc-small text-gc-quiet leading-relaxed">
            Run a whole class on one projector or open a live room so students can join right from
            their own phones.
          </p>
        </section>

        {/* 100% free commitment & privacy notice link */}
        <footer className="border-t border-gc-line/[0.12] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left">
          <p className="text-gc-small text-gc-quiet leading-relaxed">
            100% free for teachers and students. No player accounts and no real money.
          </p>
          <a
            href="/privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playSound?.('click')}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-1 shrink-0 whitespace-nowrap text-gc-small font-semibold text-gc-ink hover:text-gc-gold underline underline-offset-4 decoration-gc-line/40 hover:decoration-gc-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gc-gold rounded-gc-sm"
          >
            <span>Privacy notice</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </Modal>
  );
};

export default AboutModal;
