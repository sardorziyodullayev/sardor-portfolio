import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, var(--color-accent), var(--color-violet))',
        transformOrigin: 'left',
        scaleX,
        zIndex: 200,
        pointerEvents: 'none',
        boxShadow: '0 0 8px rgba(0,208,245,0.5)',
      }}
    />
  );
}
