import { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';
import { useScrollReveal } from '@shared/lib/hooks/useScrollReveal';
import { fadeUp } from '@shared/lib/animations';

interface AnimatedSectionProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  threshold?: number;
}

export function AnimatedSection({
  children,
  variants = fadeUp,
  className,
  threshold = 0.12,
}: AnimatedSectionProps) {
  const { ref, controls } = useScrollReveal({ threshold });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
