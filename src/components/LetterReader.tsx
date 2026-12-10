import { motion, useReducedMotion } from 'motion/react';
import { ArrowUp, Lock } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { LetterPayload } from '../types/letter';
import {
  KittyRoseIllustration,
  PinkRoseSprig,
  RibbonGarland,
} from './PinkDecorations';
import { TopBar } from './TopBar';
import { UnfoldingPage } from './UnfoldingPage';

interface LetterReaderProps {
  letter: LetterPayload;
  onReseal: () => void;
}

export function LetterReader({
  letter,
  onReseal,
}: LetterReaderProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [activePageIndex, setActivePageIndex] = useState(0);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);

  const registerRef = useCallback((index: number, el: HTMLElement | null) => {
    pageRefs.current[index] = el;
  }, []);

  useEffect(() => {
    const elements = pageRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const idxAttr = visible[0].target.getAttribute('data-page-index');
          const parsed = idxAttr ? Number.parseInt(idxAttr, 10) : 0;
          if (!Number.isNaN(parsed)) {
            setActivePageIndex(parsed);
          }
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [letter.pages.length]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pink-desk-surface min-h-screen w-full">
      <TopBar
        letter={letter}
        activePageIndex={activePageIndex}
        onReseal={onReseal}
      />

      {/* Playful Scalloped Ribbon & Bow Top Trim */}
      <RibbonGarland />

      <main className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 pt-4 pb-24 sm:px-6 sm:pt-6 sm:pb-32">
        {/* Split Hero Reveal: Hello Kitty with Pink Roses + JUST BECAUSE Title */}
        <motion.section
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 grid w-full max-w-[720px] grid-cols-1 items-center gap-6 rounded-[8px] border border-[#F0C4D6] bg-[#FFF8FB]/90 px-6 py-8 shadow-[0_12px_32px_-16px_rgba(185,62,108,0.18)] sm:mb-12 sm:grid-cols-2 sm:gap-8 sm:px-10 sm:py-10"
        >
          <div className="flex justify-center">
            <KittyRoseIllustration reducedMotion={reducedMotion} />
          </div>

          <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
            
            <h1
              className="mt-2 font-display text-4xl leading-[1.05] font-semibold tracking-wide text-[#4A152B] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              JUST BECAUSE
            </h1>
            <p className="mt-3 font-display text-2xl italic text-[#B3406C]">
              for {letter.recipientName}
            </p>
            <p className="mt-4 font-serif text-xs text-[#7D4C60]">
              Scroll gently to unfold each page · {letter.pages.length}{' '}
              {letter.pages.length === 1 ? 'sheet' : 'sheets'}
            </p>
          </div>
        </motion.section>

        {/* Scrollable stack of unfolding letter sheets */}
        <div className="flex w-full flex-col gap-12 sm:gap-16">
          {letter.pages.map((page, index) => (
            <UnfoldingPage
              key={page.id}
              page={page}
              index={index}
              totalPages={letter.pages.length}
              letter={letter}
              registerRef={registerRef}
            />
          ))}
        </div>

        {/* End-of-letter keepsake actions */}
        <footer className="mt-16 flex w-full max-w-[720px] flex-col items-center gap-6 border-t border-[#EFC4D6] pt-10 text-center">
          <PinkRoseSprig className="h-40 w-40 opacity-85" />
          <p className="font-display text-xl italic text-[#5A243A]">
            Wrapped with ribbons &amp; roses
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-[#E6B5C9] bg-[#FFFCFD] px-4 py-2 font-serif text-sm text-[#4A152B] whitespace-nowrap transition-colors duration-150 hover:bg-[#FCE6EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A152B]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              <span>Read from Top</span>
            </button>

            <button
              type="button"
              onClick={onReseal}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-[#E6B5C9] bg-[#FFFCFD] px-4 py-2 font-serif text-sm text-[#4A152B] whitespace-nowrap transition-colors duration-150 hover:bg-[#FCE6EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A152B]"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Re-seal Envelope</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
