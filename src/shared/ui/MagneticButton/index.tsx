import React, { useRef, ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  strength = 28,
  style,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 280, damping: 22 });
  const sy = useSpring(y, { stiffness: 280, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width  / 2)) * (strength / rect.width));
    y.set((e.clientY - (rect.top  + rect.height / 2)) * (strength / rect.height));
  };

  return (
    <motion.div
      ref={ref}
      style={{ ...style, x: sx, y: sy, display: 'inline-flex' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
