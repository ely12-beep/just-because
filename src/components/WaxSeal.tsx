import { motion } from 'motion/react';

interface WaxSealProps {
  isBreaking: boolean;
  onClick: () => void;
  reducedMotion: boolean;
}

export function WaxSeal({
  isBreaking,
  onClick,
  reducedMotion,
}: WaxSealProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={isBreaking}
      aria-label="Break pink ribbon wax seal and open letter"
      whileHover={reducedMotion || isBreaking ? undefined : { scale: 1.06 }}
      whileTap={reducedMotion || isBreaking ? undefined : { scale: 0.94 }}
      animate={
        isBreaking
          ? reducedMotion
            ? { opacity: 0 }
            : { scale: [1, 1.09, 0.88], opacity: [1, 1, 0], y: [0, -6, -14] }
          : { scale: 1, opacity: 1, y: 0 }
      }
      transition={{ duration: reducedMotion ? 0.2 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4A152B] sm:h-24 sm:w-24"
    >
      <svg
        viewBox="0 0 140 140"
        className="h-full w-full drop-shadow-[0_6px_14px_rgba(162,92,116,0.34)] transition-transform duration-200"
        aria-hidden="true"
      >
        <defs>
          {/* Pearlescent baby-pink wax outer body */}
          <radialGradient id="pearl-wax-outer" cx="35%" cy="28%" r="74%">
            <stop offset="0%" stopColor="#FFF7FA" />
            <stop offset="28%" stopColor="#F8DAE4" />
            <stop offset="72%" stopColor="#EBBAC9" />
            <stop offset="100%" stopColor="#D794A9" />
          </radialGradient>

          {/* Glossy rim sheen */}
          <linearGradient id="pearl-wax-sheen" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#F9E0E8" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#C97D96" stopOpacity="0.45" />
          </linearGradient>

          {/* Recessed center stamp well */}
          <radialGradient id="pearl-wax-well" cx="58%" cy="62%" r="68%">
            <stop offset="0%" stopColor="#FCEEF3" />
            <stop offset="55%" stopColor="#F3CAD7" />
            <stop offset="100%" stopColor="#DC9AB0" />
          </radialGradient>

          {/* Embossed bow fill */}
          <linearGradient id="pearl-bow-fill" x1="20%" y1="15%" x2="80%" y2="85%">
            <stop offset="0%" stopColor="#FFF9FB" />
            <stop offset="55%" stopColor="#F7D6E1" />
            <stop offset="100%" stopColor="#DFA1B6" />
          </linearGradient>
        </defs>

        {/* Organic hand-poured wavy wax edge matching reference */}
        <path
          d="M70 8 C84 7, 98 11, 108 20 C120 30, 129 44, 131 60 C134 78, 129 94, 118 107 C107 120, 91 129, 73 131 C56 133, 41 129, 28 119 C15 109, 8 94, 7 76 C6 58, 13 41, 24 28 C35 16, 52 9, 70 8 Z"
          fill="url(#pearl-wax-outer)"
        />

        {/* Subtle raised pearlescent outer lip */}
        <path
          d="M70 11 C83 10, 96 14, 106 22 C117 32, 125 45, 128 60 C130 77, 126 92, 115 104 C105 116, 90 125, 73 127 C57 129, 43 125, 31 116 C19 107, 12 92, 11 76 C10 59, 16 43, 27 31 C37 19, 53 12, 70 11 Z"
          fill="none"
          stroke="url(#pearl-wax-sheen)"
          strokeWidth="3.2"
        />

        {/* Stamped inner circular depression */}
        <circle
          cx="70"
          cy="70"
          r="45"
          fill="url(#pearl-wax-well)"
          stroke="#D38EA5"
          strokeWidth="1.8"
        />
        <circle
          cx="70"
          cy="70"
          r="43.2"
          fill="none"
          stroke="#FFF8FA"
          strokeWidth="1"
          strokeOpacity="0.65"
        />

        {/* Embossed Ribbon Bow in the Center */}
        <g transform="translate(70, 72)">
          {/* Subtle emboss shadow beneath bow */}
          <g transform="translate(0, 1.5)" opacity="0.35">
            <path
              d="M-5 3 C-12 16, -18 25, -26 30 L-16 27 L-11 33 C-7 23, -4 14, -2 5 Z"
              fill="#B2657F"
            />
            <path
              d="M5 3 C12 16, 18 25, 26 30 L16 27 L11 33 C7 23, 4 14, 2 5 Z"
              fill="#B2657F"
            />
            <path
              d="M-6 -2 C-20 -20, -40 -14, -34 4 C-29 17, -13 10, -5 2 Z"
              fill="#B2657F"
            />
            <path
              d="M6 -2 C20 -20, 40 -14, 34 4 C29 17, 13 10, 5 2 Z"
              fill="#B2657F"
            />
          </g>

          {/* Left Ribbon Tail */}
          <path
            d="M-5 3 C-12 16, -18 25, -26 30 L-16 27 L-11 33 C-7 23, -4 14, -2 5 Z"
            fill="url(#pearl-bow-fill)"
            stroke="#C97E97"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Right Ribbon Tail */}
          <path
            d="M5 3 C12 16, 18 25, 26 30 L16 27 L11 33 C7 23, 4 14, 2 5 Z"
            fill="url(#pearl-bow-fill)"
            stroke="#C97E97"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Left Bow Loop */}
          <path
            d="M-6 -3 C-20 -21, -41 -14, -34 4 C-29 18, -13 10, -5 2 Z"
            fill="url(#pearl-bow-fill)"
            stroke="#C97E97"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner crease of left loop */}
          <path
            d="M-9 -1 C-19 -11, -29 -7, -26 2 C-23 9, -13 5, -8 1"
            fill="none"
            stroke="#C97E97"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Right Bow Loop */}
          <path
            d="M6 -3 C20 -21, 41 -14, 34 4 C29 18, 13 10, 5 2 Z"
            fill="url(#pearl-bow-fill)"
            stroke="#C97E97"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Inner crease of right loop */}
          <path
            d="M9 -1 C19 -11, 29 -7, 26 2 C23 9, 13 5, 8 1"
            fill="none"
            stroke="#C97E97"
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Center Ribbon Knot */}
          <rect
            x="-6.5"
            y="-6"
            width="13"
            height="11.5"
            rx="4.5"
            fill="url(#pearl-bow-fill)"
            stroke="#C97E97"
            strokeWidth="1.6"
          />
          {/* Specular highlight on knot */}
          <path
            d="M-3 -3.2 H3"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>
      </svg>
    </motion.button>
  );
}
