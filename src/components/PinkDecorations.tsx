import { motion } from 'motion/react';
import { useState } from 'react';

export function PinkRoseSprig({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <img
      src="/assets/aistudio/image_062f0d6d.png"
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`pointer-events-none object-contain drop-shadow-[0_4px_10px_rgba(145,52,89,0.16)] select-none ${className}`}
    />
  );
}

export function SatinRibbonBow({ className = '' }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <img
      src="/assets/aistudio/image_614c9a5a.png"
      alt=""
      aria-hidden="true"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`pointer-events-none object-contain drop-shadow-[0_4px_8px_rgba(145,52,89,0.16)] select-none ${className}`}
    />
  );
}

export function RibbonGarland() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden select-none"
    >
      {/* Top scalloped baby-pink trim */}
      <svg
        viewBox="0 0 1200 76"
        preserveAspectRatio="none"
        className="h-12 w-full sm:h-16"
      >
        <defs>
          <linearGradient id="ribbon-scallop-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5A7C4" />
            <stop offset="100%" stopColor="#FAC7D9" />
          </linearGradient>
        </defs>
        <path
          d="M0,0 L1200,0 L1200,26 C1172,48 1138,48 1110,26 C1084,56 1044,58 1018,28 C992,48 956,48 930,24 C900,58 860,58 832,26 C806,48 770,48 744,24 C716,58 676,58 648,26 C622,48 586,48 560,24 C532,58 492,58 464,26 C438,48 402,48 376,24 C348,58 308,58 280,26 C254,48 218,48 192,24 C164,58 124,58 96,26 C70,48 30,48 0,26 Z"
          fill="url(#ribbon-scallop-grad)"
        />
        <path
          d="M0,26 C30,48 70,48 96,26 C124,58 164,58 192,24 C218,48 254,48 280,26 C308,58 348,58 376,24 C402,48 438,48 464,26 C492,58 532,58 560,24 C586,48 622,48 648,26 C676,58 716,58 744,24 C770,48 806,48 832,26 C860,58 900,58 930,24 C956,48 992,48 1018,28 C1044,58 1084,56 1110,26 C1138,48 1172,48 1200,26"
          fill="none"
          stroke="#FFF7FA"
          strokeWidth="2.5"
        />
        <circle cx="144" cy="40" r="4" fill="#FFF9FB" />
        <circle cx="328" cy="40" r="4" fill="#FFF9FB" />
        <circle cx="512" cy="40" r="4" fill="#FFF9FB" />
        <circle cx="696" cy="40" r="4" fill="#FFF9FB" />
        <circle cx="880" cy="40" r="4" fill="#FFF9FB" />
        <circle cx="1064" cy="40" r="4" fill="#FFF9FB" />
      </svg>

      {/* Real glossy pink satin bow stickers along the trim */}
      <div className="mx-auto -mt-6 flex max-w-5xl items-center justify-between px-6 sm:-mt-8 sm:px-16">
        <SatinRibbonBow className="h-11 w-14 -rotate-6 sm:h-14 sm:w-16" />
        <SatinRibbonBow className="hidden h-11 w-14 sm:block sm:h-14 sm:w-16" />
        <SatinRibbonBow className="h-11 w-14 rotate-6 sm:h-14 sm:w-16" />
      </div>
    </div>
  );
}

export function KittyRoseIllustration({
  reducedMotion = false,
}: {
  reducedMotion?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={
        reducedMotion
          ? undefined
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
      }
      className="relative mx-auto w-56 sm:w-64"
    >
      {/* Decorative satin bow pinned on top-left corner of keepsake frame */}
      <SatinRibbonBow className="absolute -top-5 -left-5 z-20 h-14 w-16 -rotate-12 sm:h-16 sm:w-20" />

      {/* Keepsake photo frame displaying the attached Hello Kitty & Snoopy pink gingham art */}
      <div className="relative overflow-hidden rounded-[12px] border-[5px] border-white bg-[#FDEEF3] shadow-[0_14px_30px_-10px_rgba(166,51,94,0.28)] ring-1 ring-[#F0C4D6]">
        {!failed ? (
          <div className="aspect-[4/5] w-full overflow-hidden">
            <img
              src="/assets/aistudio/image_1c638b3a.png"
              alt="Hello Kitty and Snoopy hugging in pink dinosaur outfits with a flower on pink watercolor gingham"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full scale-[1.06] object-cover object-center"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center bg-[#FDEEF3] p-6 text-center font-display text-xl italic text-[#7D4C60]">
            Just Because
          </div>
        )}
      </div>

      {/* Tulip bouquet sticker tucked at bottom-right corner */}
      <PinkRoseSprig className="absolute -right-6 -bottom-5 z-20 h-20 w-16 rotate-12 sm:h-24 sm:w-20" />
    </motion.div>
  );
}
