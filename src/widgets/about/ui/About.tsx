import { motion } from 'framer-motion';
import { SectionHeading } from '@shared/ui/SectionHeading';
import { useScrollReveal } from '@shared/lib/hooks/useScrollReveal';
import { staggerContainer, staggerItem, fadeLeft, fadeRight } from '@shared/lib/animations';
import { EXPERIENCE } from '@entities/skill';
import { useT, TranslationKey } from '@shared/lib/i18n';

export function About() {
  const { t } = useT();
  const { ref: contentRef, controls: contentControls } = useScrollReveal();
  const { ref: expRef,     controls: expControls     } = useScrollReveal({ threshold: 0.08 });

  const facts: { labelKey: TranslationKey; valueKey: TranslationKey }[] = [
    { labelKey: 'about.fact.location.label', valueKey: 'about.fact.location.value' },
    { labelKey: 'about.fact.focus.label',    valueKey: 'about.fact.focus.value'    },
    { labelKey: 'about.fact.openTo.label',   valueKey: 'about.fact.openTo.value'   },
  ];

  const values: { icon: string; titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { icon: '⚡',  titleKey: 'about.value.perf.title',     descKey: 'about.value.perf.desc'     },
    { icon: '🏗️', titleKey: 'about.value.arch.title',     descKey: 'about.value.arch.desc'     },
    { icon: '🎯',  titleKey: 'about.value.outcomes.title', descKey: 'about.value.outcomes.desc' },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          label={t('about.label')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        {/* Bio + values grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: 'clamp(1.5rem, 5vw, 3rem)',
          marginBottom: '5rem',
        }}>
          <motion.div
            ref={contentRef}
            initial="hidden"
            animate={contentControls}
            variants={fadeLeft}
          >
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.85, marginBottom: '1.25rem', fontSize: '1.02rem' }}>
              {t('about.bio.p1')}
            </p>
            <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.85, fontSize: '1.02rem' }}>
              {t('about.bio.p2')}
            </p>

            {/* Quick facts */}
            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {facts.map(({ labelKey, valueKey }) => (
                <div key={labelKey} style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--color-accent)',
                    letterSpacing: '0.08em',
                    minWidth: '80px',
                    textTransform: 'uppercase',
                  }}>{t(labelKey)}</span>
                  <span style={{ fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>{t(valueKey)}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Values / approach */}
          <motion.div
            initial="hidden"
            animate={contentControls}
            variants={fadeRight}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {values.map(({ icon, titleKey, descKey }) => (
              <div key={titleKey} className="glass-card" style={{ padding: '1.4rem 1.6rem', display: 'flex', gap: '1rem' }}>
                <span style={{ fontSize: '1.4rem', flexShrink: 0, marginTop: '2px' }}>{icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.35rem' }}>
                    {t(titleKey)}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                    {t(descKey)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Experience timeline */}
        <SectionHeading label="" title={t('about.experience')} />

        <motion.div
          ref={expRef}
          initial="hidden"
          animate={expControls}
          variants={staggerContainer(0.12)}
          style={{ display: 'flex', flexDirection: 'column', gap: '0', position: 'relative' }}
        >
          {/* Vertical line */}
          <div style={{
            position: 'absolute',
            left: '11px',
            top: '6px',
            bottom: '6px',
            width: '1px',
            background: 'linear-gradient(to bottom, var(--color-accent), var(--color-violet), transparent)',
            opacity: 0.3,
          }} />

          {EXPERIENCE.map((exp) => (
            <motion.div
              key={exp.id}
              variants={staggerItem}
              style={{
                display: 'grid',
                gridTemplateColumns: '24px 1fr',
                gap: '1.5rem',
                paddingBottom: '2.5rem',
              }}
            >
              {/* Dot */}
              <div style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--color-accent)',
                border: '2px solid var(--color-bg)',
                marginTop: '5px',
                flexShrink: 0,
                boxShadow: '0 0 8px rgba(0,208,245,0.5)',
              }} />

              {/* Content */}
              <div
                className="exp-glass"
                style={{ padding: '1rem 1.25rem', background: 'rgba(255,255,255,0.015)', border: '1px solid var(--color-border)', borderRadius: '10px' }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem' }}>
                    {t(exp.companyKey)}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--color-accent)',
                    padding: '0.2rem 0.6rem',
                    background: 'var(--color-accent-dim)',
                    borderRadius: '4px',
                  }}>
                    {t(exp.roleKey)}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    color: 'var(--color-text-subtle)',
                    marginLeft: 'auto',
                  }}>
                    {t(exp.periodKey)}
                  </span>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {exp.highlightKeys.map((hKey) => (
                    <li key={hKey} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--color-accent)', marginTop: '5px', flexShrink: 0, fontSize: '0.6rem' }}>▸</span>
                      <span style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>{t(hKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
