import React, {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';

export const EASE_STANDARD = [0.22, 1, 0.36, 1] as const;
export const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function Reveal({children, delay = 0, className = '', yOffset = 20}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: yOffset}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, margin: '-48px'}}
      transition={{duration: 0.68, delay, ease: EASE_STANDARD}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function EditorialImageReveal({
  children,
  className = '',
  delay = 0.08,
}: EditorialImageRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, scale: 1.03}}
      whileInView={{opacity: 1, scale: 1}}
      viewport={{once: true, margin: '-40px'}}
      transition={{duration: 0.82, delay, ease: EASE_REVEAL}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxFrame({children, className = '', offset = 28}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{y}} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
