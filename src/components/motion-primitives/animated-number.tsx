'use client';
import { cn } from '@/lib/utils';
import { motion, SpringOptions, useSpring, useTransform } from 'motion/react';
import { useEffect, useMemo } from 'react';

export type AnimatedNumberProps = {
  value: number;
  className?: string;
  springOptions?: SpringOptions;
  as?: keyof JSX.IntrinsicElements;
  locale?: string;
};

export function AnimatedNumber({
  value,
  className,
  springOptions,
  as = 'span',
  locale = 'en-IN',
}: AnimatedNumberProps) {
  const MotionComponent = useMemo(() => motion.create(as), [as]);

  const safeValue = Number.isFinite(value) ? value : 0;
  const spring = useSpring(safeValue, springOptions);
  const display = useTransform(spring, (current) => {
    const num = Number.isFinite(current) ? Math.round(current) : Math.round(safeValue);
    return num.toLocaleString(locale);
  });

  useEffect(() => {
    spring.set(safeValue);
  }, [spring, safeValue]);

  return (
    <MotionComponent className={cn('tabular-nums', className)}>
      {display}
    </MotionComponent>
  );
}
