import { motion, useReducedMotion } from 'motion/react';
import { WAX_PALETTES } from '../data/defaultLetter';
import type { LetterPayload, LetterStage } from '../types/letter';
import { PinkRoseSprig, SatinRibbonBow } from './PinkDecorations';
import { WaxSeal } from './WaxSeal';

interface EnvelopeStageProps {
  letter: LetterPayload;
  stage: LetterStage;
  onOpen: () => void;
}

export function EnvelopeStage({
  letter,
  stage,
  onOpen,
}: EnvelopeStageProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const isOpening = stage === 'opening';
  const palette = WAX_PALETTES[letter.waxTone] ?? WAX_PALETTES.blush;

  return (
    <main className="pink-desk-surface relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-4 py-8 sm:px-8 sm:py-10">
      {/* Delicate satin ribbon bows framing the desk corners */}
      <SatinRibbonBow className="pointer-events-none fixed top-12 left-4 h-12 w-16 opacity-80 -rotate-12 sm:top-14 sm:left-10 sm:h-16 sm:w-20" />
      <SatinRibbonBow className="pointer-events-none fixed right-4 bottom-10 h-12 w-16 opacity-80 rotate-12 sm:right-10 sm:bottom-14 sm:h-16 sm:w-20" />

      {/* Quiet top caption */}
      <header className="relative z-10 flex w-full max-w-4xl items-center justify-center gap-4 text-xs text-[#6B3349]">
        <span className="font-serif tracking-wide">{letter.dateLabel}</span>
      </header>

      {/* Primary centered envelope focal stage */}
      <section
        aria-label="Sealed letter envelope"
        className="relative z-10 my-auto flex w-full max-w-[540px] flex-col items-center py-4"
      >
        {/* Centered intro headline above envelope */}
        <motion.div
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -10 : 0 }}
          transition={{ duration: 0.3 }}
          className="mb-8 text-center sm:mb-10"
        >
          <h1 className="font-serif text-3xl font-normal tracking-tight text-[#4A152B] sm:text-4xl">
            i have something
          </h1>
          <p className="mt-1 font-display text-3xl italic text-[#A83862] sm:text-4xl">
            for you.
          </p>
        </motion.div>

        {/* Clean Baby-Pink Envelope with Tapered Flaps & Pearlescent Ribbon Wax Seal */}
        <motion.div
          initial={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 20, scale: 0.97, rotate: -2.5 }
          }
          animate={
            isOpening
              ? reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 38, scale: 0.97, rotate: 0 }
              : reducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, rotate: -2 }
          }
          whileHover={
            reducedMotion || isOpening ? undefined : { rotate: 0, scale: 1.01 }
          }
          transition={{
            duration: isOpening ? (reducedMotion ? 0.35 : 0.6) : 0.55,
            delay: isOpening ? (reducedMotion ? 0.1 : 0.65) : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative w-full max-w-[490px]"
          style={{ perspective: '1400px' }}
        >
          {/* Soft ambient shadow on desk */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 -bottom-4 h-8 rounded-full bg-[#B93E6C]/18 blur-lg"
          />

          {/* Envelope Outer Body */}
          <div className="relative aspect-[1.52/1] w-full overflow-visible rounded-[3px] border border-[#E5B8C6] bg-[#F7D1DC] shadow-[0_14px_34px_-14px_rgba(145,52,89,0.24)]">
            {/* Inner envelope liner visible when flap opens */}
            <div
              aria-hidden="true"
              className="absolute inset-[1px] overflow-hidden rounded-[2px] bg-[#F2C2D0]"
            >
              <div
                className="h-full w-full opacity-35"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.45) 10px, rgba(255,255,255,0.45) 11px)',
                }}
              />
            </div>

            {/* Rising letter sheet inside pocket */}
            <motion.div
              aria-hidden="true"
              initial={{ y: 12, opacity: 0.96 }}
              animate={
                isOpening
                  ? reducedMotion
                    ? { y: -24, opacity: 1 }
                    : { y: -115, opacity: 1 }
                  : { y: 12, opacity: 0.96 }
              }
              transition={{
                duration: 0.68,
                delay: isOpening ? 0.28 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pink-paper-sheet absolute inset-x-5 top-4 bottom-6 z-10 rounded-[3px] border border-[#F2C6D8] p-6 shadow-sm sm:inset-x-7 sm:p-8"
            >
              <div className="flex flex-col gap-1.5 opacity-75">
                <span className="font-serif text-[11px] tracking-widest text-[#9C4D6C] uppercase">
                  Just Because
                </span>
                <p className="font-display text-xl italic text-[#4A152B] sm:text-2xl">
                  {letter.salutation}
                </p>
                <div className="mt-1.5 h-px w-16 bg-[#EBB9CD]" />
              </div>
            </motion.div>

            {/* Clean Diagonal Side & Bottom Flaps matching reference image */}
            <svg
              viewBox="0 0 300 198"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-[2px]"
            >
              <defs>
                <linearGradient id="env-side-left" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F5C9D6" />
                  <stop offset="100%" stopColor="#F9D8E2" />
                </linearGradient>
                <linearGradient id="env-side-right" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F3C5D3" />
                  <stop offset="100%" stopColor="#F9D8E2" />
                </linearGradient>
                <linearGradient id="env-bottom-flap" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0%" stopColor="#F5CAD7" />
                  <stop offset="100%" stopColor="#F9D7E1" />
                </linearGradient>
              </defs>

              {/* Left Fold */}
              <polygon
                points="0,0 132,99 0,198"
                fill="url(#env-side-left)"
              />
              {/* Right Fold */}
              <polygon
                points="300,0 168,99 300,198"
                fill="url(#env-side-right)"
              />

              {/* Subtle rounded bottom fold meeting under the seal */}
              <path
                d="M0,198 Q18,176 42,162 L130,96 Q150,82 170,96 L258,162 Q282,176 300,198 Z"
                fill="url(#env-bottom-flap)"
              />

              {/* Delicate diagonal fold shadow seams */}
              <path
                d="M0,198 Q18,176 42,162 L130,96 Q150,82 170,96 L258,162 Q282,176 300,198"
                fill="none"
                stroke="#DFACBC"
                strokeWidth="1.1"
              />
              <line
                x1="0"
                y1="0"
                x2="130"
                y2="96"
                stroke="#DFACBC"
                strokeWidth="0.9"
              />
              <line
                x1="300"
                y1="0"
                x2="170"
                y2="96"
                stroke="#DFACBC"
                strokeWidth="0.9"
              />
            </svg>

            {/* Top Hinged Flap (Smoothly Curved Shoulders + Tapered V-Tip) */}
            <motion.div
              initial={{ rotateX: 0 }}
              animate={
                isOpening
                  ? reducedMotion
                    ? { rotateX: 0, opacity: 0.2 }
                    : { rotateX: -175 }
                  : { rotateX: 0 }
              }
              transition={{
                duration: 0.56,
                delay: isOpening ? 0.14 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: isOpening ? 5 : 30,
              }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
            >
              {/* Front of Top Flap */}
              <svg
                viewBox="0 0 300 123"
                preserveAspectRatio="none"
                className="h-full w-full drop-shadow-[0_3px_5px_rgba(162,92,116,0.16)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <defs>
                  <linearGradient id="env-top-flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F9D9E3" />
                    <stop offset="100%" stopColor="#F5C9D6" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,0 L300,0 Q288,28 262,43 L166,105 Q150,115 134,105 L38,43 Q12,28 0,0 Z"
                  fill="url(#env-top-flap)"
                  stroke="#DFACBC"
                  strokeWidth="1.1"
                />
              </svg>

              {/* Back of Top Flap (visible once unfolded) */}
              <svg
                viewBox="0 0 300 123"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
                style={{
                  transform: 'rotateX(180deg)',
                  backfaceVisibility: 'hidden',
                }}
              >
                <path
                  d="M0,0 L300,0 Q288,28 262,43 L166,105 Q150,115 134,105 L38,43 Q12,28 0,0 Z"
                  fill="#F2C2D0"
                />
              </svg>
            </motion.div>

            {/* Tucked Pink Tulip Bouquet peeking behind the pearlescent ribbon wax seal */}
            <motion.div
              aria-hidden="true"
              animate={
                isOpening
                  ? { opacity: 0, y: -16, scale: 0.92 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute top-[35%] left-1/2 z-35 -translate-x-1/2 -translate-y-1/2"
            >
              <PinkRoseSprig className="h-28 w-24 -rotate-12 sm:h-32 sm:w-28" />
            </motion.div>

            {/* Centered Pearlescent Ribbon Wax Seal */}
            <div className="absolute top-[55%] left-1/2 z-40 -translate-x-1/2 -translate-y-1/2">
              <WaxSeal
                isBreaking={isOpening}
                onClick={onOpen}
                reducedMotion={reducedMotion}
              />
            </div>
          </div>
        </motion.div>

        {/* Quiet click-to-open cue & accessible button */}
        <motion.div
          animate={{ opacity: isOpening ? 0 : 1 }}
          transition={{ duration: 0.25 }}
          className="mt-9 flex flex-col items-center gap-3 text-center"
        >
          <p className="font-serif text-xs tracking-wide text-[#7D3A54]">
            click the seal to open
          </p>
          <button
            type="button"
            onClick={onOpen}
            disabled={isOpening}
            className="min-h-[42px] cursor-pointer rounded-md px-6 py-2 font-serif text-sm font-medium text-white shadow-sm transition-opacity duration-150 hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A152B]"
            style={{ backgroundColor: palette.buttonBg }}
          >
            Open Letter
          </button>
        </motion.div>
      </section>

      <div aria-hidden="true" className="h-6" />
    </main>
  );
}
