import { useMemo } from 'react';

export const EXPO_OUT_EASE = [0.16, 1, 0.3, 1] as const;

interface OpeningTextTransitionProps {
  text: string;
  animateWords?: boolean;
  className?: string;
  baseDelayMs?: number;
  wordStaggerMs?: number;
  durationMs?: number;
}

/**
 * Architectural word-masked rise reveal for hero opening typography.
 * Splits strictly on whitespace so Gujarati and Devanagari vowel signs
 * and conjunct ligatures shape intact without character tearing.
 * On post-open language swaps (`animateWords=false`), switches via a light
 * opacity crossfade without replaying the opening entrance.
 */
export function OpeningTextTransition({
  text,
  animateWords = true,
  className = '',
  baseDelayMs = 40,
  wordStaggerMs = 30,
  durationMs = 400,
}: OpeningTextTransitionProps) {
  const words = useMemo(() => text.trim().split(/\s+/), [text]);

  if (!animateWords) {
    return (
      <span
        className={`hero-swap-animate inline ${className}`}
        style={{ animationDuration: '180ms', animationDelay: '0ms' }}
      >
        {text}
      </span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${idx}-${word}`}>
          <span className='inline-block overflow-hidden px-[0.04em] py-[0.16em] -mx-[0.04em] -my-[0.16em] align-bottom'>
            <span
              className='hero-word-animate inline-block'
              style={{
                animationDuration: `${durationMs}ms`,
                animationDelay: `${baseDelayMs + idx * wordStaggerMs}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}
