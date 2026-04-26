import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [visible, setVisible]     = useState(false);
  const [hovering, setHovering]   = useState(false);
  const [clicking, setClicking]   = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Outer ring — smooth spring lag
  const rx = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.5 });
  const ry = useSpring(my, { stiffness: 120, damping: 20, mass: 0.5 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const enter = () => setHovering(true);
    const leave = () => setHovering(false);
    const down  = () => setClicking(true);
    const up    = () => setClicking(false);
    const hide  = () => setVisible(false);

    window.addEventListener('mousemove',  move);
    window.addEventListener('mousedown',  down);
    window.addEventListener('mouseup',    up);
    document.querySelectorAll('a, button, [role=button]').forEach((el) => {
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
    });
    document.addEventListener('mouseleave', hide);

    return () => {
      window.removeEventListener('mousemove',  move);
      window.removeEventListener('mousedown',  down);
      window.removeEventListener('mouseup',    up);
      document.removeEventListener('mouseleave', hide);
    };
  }, [mx, my, visible]);

  if (!visible) return null;

  const outerSize = hovering ? 36 : clicking ? 18 : 26;
  const dotSize   = clicking ? 3  : 4;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: rx,
          y: ry,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9998,
          width: outerSize,
          height: outerSize,
          borderRadius: '50%',
          border: `1px solid ${hovering ? 'var(--color-accent)' : 'rgba(0,208,245,0.5)'}`,
          backgroundColor: 'transparent',
          transition: 'width 0.18s ease, height 0.18s ease, border-color 0.18s ease',
        }}
      />
      {/* Inner dot — follows precisely */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          x: mx,
          y: my,
          translateX: '-50%',
          translateY: '-50%',
          pointerEvents: 'none',
          zIndex: 9999,
          width: dotSize,
          height: dotSize,
          borderRadius: '50%',
          backgroundColor: 'var(--color-accent)',
          transition: 'width 0.15s ease, height 0.15s ease',
        }}
      />
    </>
  );
}
