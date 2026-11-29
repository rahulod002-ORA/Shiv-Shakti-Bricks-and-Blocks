'use client';
import React, { ReactNode, useMemo } from 'react';
import { motion, Variants } from 'motion/react';

export type PresetType =
  | 'fade'
  | 'slide'
  | 'scale'
  | 'blur'
  | 'blur-slide';

export type AnimatedGroupProps = {
  children: ReactNode;
  className?: string;
  variants?: {
    container?: Variants;
    item?: Variants;
  };
  preset?: PresetType;
  as?: keyof JSX.IntrinsicElements;
  asChild?: keyof JSX.IntrinsicElements;
  staggerChildren?: number;
};

const defaultItemVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const presetVariants: Record<PresetType, Variants> = {
  fade: {},
  slide: {
    hidden: { y: 12 },
    visible: {
      y: 0,
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  },
  scale: {
    hidden: { scale: 0.95 },
    visible: {
      scale: 1,
      transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
    },
  },
  blur: {
    hidden: { filter: 'blur(4px)' },
    visible: {
      filter: 'blur(0px)',
      transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
    },
  },
  'blur-slide': {
    hidden: { filter: 'blur(4px)', y: 12 },
    visible: {
      filter: 'blur(0px)',
      y: 0,
      transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
    },
  },
};

const addDefaultVariants = (variants: Variants): Variants => ({
  hidden: { ...defaultItemVariants.hidden, ...variants.hidden },
  visible: { ...defaultItemVariants.visible, ...variants.visible },
});

export function AnimatedGroup({
  children,
  className,
  variants,
  preset = 'slide',
  as = 'div',
  asChild = 'div',
  staggerChildren = 0.06,
}: AnimatedGroupProps) {
  const containerVariants = useMemo<Variants>(
    () =>
      variants?.container || {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren },
        },
      },
    [variants?.container, staggerChildren]
  );

  const itemVariants = useMemo<Variants>(
    () => variants?.item || addDefaultVariants(presetVariants[preset] || {}),
    [variants?.item, preset]
  );

  const MotionComponent = useMemo(() => motion.create(as), [as]);
  const MotionChild = useMemo(() => motion.create(asChild), [asChild]);

  return (
    <MotionComponent
      initial='hidden'
      animate='visible'
      variants={containerVariants}
      className={className}
    >
      {React.Children.map(children, (child, index) => (
        <MotionChild key={index} variants={itemVariants}>
          {child}
        </MotionChild>
      ))}
    </MotionComponent>
  );
}
