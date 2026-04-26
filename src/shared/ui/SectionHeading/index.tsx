import { motion } from 'framer-motion';
import { useScrollReveal } from '@shared/lib/hooks/useScrollReveal';
import { staggerContainer, staggerItem } from '@shared/lib/animations';

interface SectionHeadingProps {
  label: string;  // small overline label e.g. "02 / Projects"
  title: string;
  subtitle?: string;
}

export function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  const { ref, controls } = useScrollReveal({ threshold: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={staggerContainer(0.1)}
      style={{ marginBottom: '3rem' }}
    >
      <motion.p variants={staggerItem} style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        fontWeight: 500,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'var(--color-accent)',
        marginBottom: '0.75rem',
      }}>
        {label}
      </motion.p>

      <motion.h2 variants={staggerItem} style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2rem, 5vw, 3.25rem)',
        fontWeight: 700,
        lineHeight: 1.1,
        color: 'var(--color-text-primary)',
        marginBottom: subtitle ? '1rem' : 0,
      }}>
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p variants={staggerItem} style={{
          fontSize: '1.05rem',
          color: 'var(--color-text-muted)',
          maxWidth: '540px',
          lineHeight: 1.7,
        }}>
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
