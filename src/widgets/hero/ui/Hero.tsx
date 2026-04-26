import { motion } from 'framer-motion';
import { heroContainer, heroLine } from '@shared/lib/animations';
import { useT } from '@shared/lib/i18n';

export function Hero() {
  const { t } = useT();
  const STATS = [
    { value: '3+',  label: t('hero.stat.years')    },
    { value: '70+', label: t('hero.stat.students') },
    { value: '6+',  label: t('hero.stat.projects') },
  ];

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,208,245,0.07) 0%, transparent 70%)',
      }}
    >
      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(9,9,14,0.72) 100%)',
        pointerEvents: 'none',
      }} />

      {/* ── Hero content: full viewport width, generous side padding, NO inner maxWidth ── */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        paddingLeft:  'clamp(1.25rem, 8vw, 9rem)',
        paddingRight: 'clamp(1.25rem, 8vw, 9rem)',
        paddingTop: '88px',
        paddingBottom: '2rem',
      }}>
        <motion.div variants={heroContainer} initial="hidden" animate="visible">

          {/* Overline */}
          <motion.div variants={heroLine} style={{ marginBottom: '1.75rem' }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--color-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
            }}>
              <span style={{ width: '28px', height: '1.5px', background: 'var(--color-accent)', display: 'inline-block', flexShrink: 0 }} />
              {t('hero.location')}
            </span>
          </motion.div>

          {/* NAME — fluid, uncapped, never clipped */}
          <motion.h1
            variants={heroLine}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.75rem, 8vw, 7.5rem)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
              color: 'var(--color-text-primary)',
              marginBottom: '0.08em',
              whiteSpace: 'nowrap',
            }}
          >
            Sardor
          </motion.h1>

          <motion.h1
            variants={heroLine}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.75rem, 8vw, 7.5rem)',
              fontWeight: 800,
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
              marginBottom: '2.5rem',
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-violet) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              whiteSpace: 'nowrap',
            }}
          >
            Ziyodullayev
          </motion.h1>

          {/* Role */}
          <motion.p variants={heroLine} style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.3rem)',
            color: 'var(--color-text-muted)',
            marginBottom: '1rem',
            lineHeight: 1.65,
            maxWidth: '600px',
          }}>
            {t('hero.role.lead')}{' '}
            <span style={{ color: 'var(--color-accent)',  fontWeight: 600 }}>React.</span>{' '}
            <span style={{ color: 'var(--color-violet)', fontWeight: 600 }}>Node.js.</span>{' '}
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>TypeScript.</span>
          </motion.p>

          <motion.p variants={heroLine} style={{
            fontSize: '0.97rem',
            color: 'var(--color-text-subtle)',
            maxWidth: '480px',
            lineHeight: 1.8,
            marginBottom: '3rem',
          }}>
            {t('hero.role.bio')}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={heroLine} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="glass-btn glass-btn--primary">
              <span className="glass-btn__shimmer" />
              <span className="glass-btn__content">
                {t('hero.cta.projects')}
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </a>
            <a href="mailto:sardorziyodullayev@gmail.com" className="glass-btn">
              <span className="glass-btn__shimmer" />
              <span className="glass-btn__content">{t('hero.cta.contact')}</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div variants={heroLine} style={{
            display: 'flex',
            gap: 'clamp(1.5rem, 6vw, 3.5rem)',
            marginTop: '5rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid var(--color-border)',
            flexWrap: 'wrap',
          }}>
            {STATS.map(({ value, label }) => (
              <div key={label}>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.4rem',
                  fontWeight: 800,
                  color: 'var(--color-accent)',
                  lineHeight: 1,
                  marginBottom: '0.3rem',
                }}>
                  {value}
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.14em',
                  color: 'var(--color-text-subtle)',
                  textTransform: 'uppercase',
                }}>
                  {label}
                </div>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
        style={{
          position: 'absolute', bottom: '2rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.2em', color: 'var(--color-text-subtle)' }}>
          {t('hero.scroll')}
        </span>
        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: '1px', height: '34px', background: 'linear-gradient(to bottom, var(--color-accent), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
