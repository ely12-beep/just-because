import { motion, useScroll, useSpring } from 'motion/react';
import { Lock } from 'lucide-react';
import { WAX_PALETTES } from '../data/defaultLetter';
import type { LetterPayload } from '../types/letter';

interface TopBarProps {
  letter: LetterPayload;
  activePageIndex: number;
  onReseal: () => void;
}

export function TopBar({
  letter,
  activePageIndex,
  onReseal,
}: TopBarProps) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const palette = WAX_PALETTES[letter.waxTone] ?? WAX_PALETTES.blush;
  const totalPages = letter.pages.length;
  const currentPageStr = String(Math.min(activePageIndex + 1, totalPages)).padStart(
    2,
    '0'
  );
  const totalPageStr = String(totalPages).padStart(2, '0');

  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-[#F0C4D6] bg-[#FDEBF2]/92 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-line letter wordmark */}
        <div className="min-w-0 shrink-0">
          <span className="block truncate font-display text-lg font-semibold italic text-[#4A152B] whitespace-nowrap sm:text-xl">
            for {letter.recipientName}
          </span>
        </div>

        {/* Zone 2: Clean unboxed tabular-nums page counter */}
        <div className="hidden items-center gap-2 font-serif text-xs text-[#7D4C60] whitespace-nowrap sm:flex">
          <span>Just Because</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            Page {currentPageStr} of {totalPageStr}
          </span>
        </div>

        {/* Zone 3: Re-seal envelope action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onReseal}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 font-serif text-xs font-medium text-[#5A243A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F9D5E3] hover:text-[#3D1828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A152B]"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Re-seal</span>
          </button>
        </div>
      </div>

      {/* Slim reading depth indicator along bottom hairline */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: smoothProgress,
          transformOrigin: 'left center',
          backgroundColor: palette.buttonBg,
        }}
        className="absolute inset-x-0 bottom-0 h-[2px]"
      />
    </header>
  );
}
