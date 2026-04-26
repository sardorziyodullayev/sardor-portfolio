import { useInView } from 'react-intersection-observer';
import { useAnimation, AnimationControls } from 'framer-motion';
import { useEffect } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  triggerOnce?: boolean;
}

interface UseScrollRevealReturn {
  ref: (node?: Element | null) => void;
  controls: AnimationControls;
  inView: boolean;
}

export function useScrollReveal({
  threshold = 0.15,
  triggerOnce = true,
}: UseScrollRevealOptions = {}): UseScrollRevealReturn {
  const controls = useAnimation();
  const { ref, inView } = useInView({ threshold, triggerOnce });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    } else if (!triggerOnce) {
      controls.start('hidden');
    }
  }, [inView, controls, triggerOnce]);

  return { ref, controls, inView };
}
