/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { EnvelopeStage } from './components/EnvelopeStage';
import { LetterReader } from './components/LetterReader';
import { DEFAULT_LETTER } from './data/defaultLetter';
import type { LetterStage } from './types/letter';

export default function App() {
  const reducedMotion = Boolean(useReducedMotion());
  const [stage, setStage] = useState<LetterStage>('sealed');
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');

    const delay = reducedMotion ? 320 : 1050;
    openTimerRef.current = window.setTimeout(() => {
      setStage('reading');
      window.scrollTo({ top: 0 });
    }, delay);
  };

  const handleReseal = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }
    window.scrollTo({ top: 0 });
    setStage('sealed');
  };

  return stage === 'reading' ? (
    <LetterReader letter={DEFAULT_LETTER} onReseal={handleReseal} />
  ) : (
    <EnvelopeStage
      letter={DEFAULT_LETTER}
      stage={stage}
      onOpen={handleOpenEnvelope}
    />
  );
}
