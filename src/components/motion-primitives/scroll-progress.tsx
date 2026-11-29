'use client';

import { motion, SpringOptions, useScroll, useSpring, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';
import { RefObject } from 'react';

export type ScrollProgressProps = {
  className?: string;
  springOptions?: SpringOptions;
  containerRef?: RefObject<HTMLDivElement | null>;
};

const DEFAULT_SPRING_OPTIONS: SpringOptions = {
  stiffness: 240,
  damping: 36,
  restDelta: 0.001,
};

export function ScrollProgress({
  className,
  springOptions,
  containerRef,
}: ScrollProgressProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    container: containerRef as RefObject<HTMLElement>,
    layoutEffect: Boolean(containerRef?.current),
  });

  const scaleX = useSpring(scrollYProgress, {
    ...DEFAULT_SPRING_OPTIONS,
    ...(springOptions ?? {}),
  });

  return (
    <motion.div
      aria-hidden='true'
      className={cn('pointer-events-none inset-x-0 h-[2.5px] origin-left', className)}
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
      }}
    />
  );
}
