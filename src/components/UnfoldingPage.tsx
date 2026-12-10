import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import type { LetterPage, LetterPayload } from '../types/letter';
import { PinkRoseSprig, SatinRibbonBow } from './PinkDecorations';

interface UnfoldingPageProps {
  page: LetterPage;
  index: number;
  totalPages: number;
  letter: LetterPayload;
  registerRef: (index: number, el: HTMLElement | null) => void;
}

export function UnfoldingPage({
  page,
  index,
  totalPages,
  letter,
  registerRef,
}: UnfoldingPageProps) {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sheetRef,
    offset: ['start 0.96', 'start 0.34'],
  });

  const rotateX = useTransform(
    scrollYProgress,
    [0, 1],
    index === 0 || reducedMotion ? [0, 0] : [18, 0]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    index === 0 || reducedMotion ? [1, 1] : [0.965, 1]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    index === 0 || reducedMotion ? [0, 0] : [32, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    index === 0 || reducedMotion ? [1, 1] : [0.6, 1]
  );
  const foldShadowOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    index === 0 || reducedMotion ? [0, 0] : [0.16, 0]
  );

  const paragraphs = page.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const pageNumberLabel = `${String(index + 1).padStart(2, '0')} / ${String(
    totalPages
  ).padStart(2, '0')}`;
  const isFirst = index === 0;
  const isLast = index === totalPages - 1;

  return (
    <article
      ref={(el) => {
        sheetRef.current = el as HTMLDivElement | null;
        registerRef(index, el);
      }}
      data-page-index={index}
      aria-label={`Page ${index + 1} of ${totalPages}`}
      className="w-full"
      style={{ perspective: '1300px' }}
    >
      <motion.div
        initial={
          isFirst && !reducedMotion
            ? { opacity: 0, y: 28, rotateX: 8 }
            : false
        }
        animate={isFirst ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
        transition={
          isFirst
            ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
            : undefined
        }
        style={
          isFirst
            ? { transformOrigin: 'top center' }
            : {
                rotateX,
                scale,
                y,
                opacity,
                transformOrigin: 'top center',
              }
        }
        className="pink-paper-sheet relative mx-auto w-full max-w-[720px] overflow-hidden rounded-[6px] border border-[#F0C4D6] px-6 py-10 shadow-[0_14px_38px_-18px_rgba(166,51,94,0.2)] sm:px-14 sm:py-14"
      >
        {/* Dynamic unfolding crease shadow overlay */}
        {!isFirst && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: foldShadowOpacity }}
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#9C4D6C]/18 via-[#9C4D6C]/5 to-transparent"
          />
        )}

        {/* Subtle tactile paper fold line */}
        <div
          aria-hidden="true"
          className="paper-crease-highlight pointer-events-none absolute inset-x-0 top-1/2 h-[2px] opacity-35"
        />

        {/* Subtle alternating ribbon bow or tulip bouquet sticker in upper right corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3.5 right-4 opacity-90 sm:top-4 sm:right-6"
        >
          {index % 2 === 0 ? (
            <SatinRibbonBow className="h-9 w-12 rotate-6" />
          ) : (
            <PinkRoseSprig className="h-12 w-10 rotate-12" />
          )}
        </div>

        {/* Sheet Header Metadata (unboxed typographic separation) */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#F4D5E2] pr-14 pb-4 text-xs text-[#7D4C60]">
          <div className="flex items-center gap-2 font-serif">
            <span>{page.chapterLabel}</span>
            {page.acrosticLetter && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-display text-sm font-semibold text-[#A6335E]">
                  {page.acrosticLetter}
                </span>
              </>
            )}
          </div>
          <span className="font-serif tabular-nums tracking-wider text-[#8C5269]">
            {pageNumberLabel}
          </span>
        </header>

        {/* Opening Salutation on Page 1 */}
        {isFirst && (
          <h2
            className="mb-7 font-display text-3xl font-medium italic text-[#4A152B] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            {letter.salutation}
          </h2>
        )}

        {/* Optional Sheet Heading */}
        {page.heading && (
          <h3
            className="mb-6 font-display text-2xl font-medium text-[#4A152B] sm:text-[1.75rem]"
            style={{ textWrap: 'balance' }}
          >
            {page.heading}
          </h3>
        )}

        {/* Prose Column */}
        <div className="max-w-prose space-y-6 font-serif text-[16px] leading-[1.85] text-[#3D1828] sm:text-[17px]">
          {paragraphs.map((paragraph, pIdx) => {
            const emphasizeAcrostic = Boolean(page.acrosticLetter) && pIdx === 0;
            if (emphasizeAcrostic && paragraph.length > 1) {
              const firstChar = paragraph.slice(0, 1);
              const restText = paragraph.slice(1);
              return (
                <p key={pIdx}>
                  <span className="float-left mr-3 mt-1 font-display text-[3.5rem] leading-[0.8] font-bold text-[#B33966] select-none sm:text-[3.9rem]">
                    {firstChar}
                  </span>
                  <span>{restText}</span>
                </p>
              );
            }

            return <p key={pIdx}>{paragraph}</p>;
          })}
        </div>

        {/* Optional Centered Editorial Pull Quote (hairline dividers only) */}
        {page.pullQuote && (
          <blockquote className="my-10 border-y border-[#F2C6D8] py-7 text-center">
            <p
              className="mx-auto max-w-lg font-display text-2xl leading-snug font-medium italic text-[#5B1F37] sm:text-[1.65rem]"
              style={{ textWrap: 'balance' }}
            >
              “{page.pullQuote}”
            </p>
          </blockquote>
        )}

        {/* Closing Signature & P.S. on Final Page */}
        {isLast && (
          <footer className="mt-12 border-t border-[#F4D5E2] pt-8">
            <p className="font-serif text-base italic text-[#6B3349]">
              {letter.closingLine}
            </p>
            <p className="mt-3 font-display text-3xl font-semibold italic text-[#4A152B] sm:text-4xl">
              Snoopy
            </p>

            {letter.postscript.trim().length > 0 && (
              <div className="mt-8 border-t border-dashed border-[#EFC4D6] pt-5 font-serif text-sm leading-relaxed text-[#6B3349]">
                <span className="font-medium italic text-[#4A152B]">P.S. </span>
                <span>{letter.postscript}</span>
              </div>
            )}
          </footer>
        )}
      </motion.div>
    </article>
  );
}
