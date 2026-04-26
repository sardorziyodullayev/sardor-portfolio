import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@shared/ui/SectionHeading';
import { SKILL_GROUPS } from '@entities/skill';
import { staggerContainer, staggerItem } from '@shared/lib/animations';
import { useScrollReveal } from '@shared/lib/hooks/useScrollReveal';
import { useT, TranslationKey } from '@shared/lib/i18n';

export function Skills() {
  const { t } = useT();
  const [active, setActive] = useState<number>(0);
  const { ref, controls } = useScrollReveal({ threshold: 0.08 });
  const group = SKILL_GROUPS[active];

  const APPROACH: { icon: string; titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { icon: '🧩',  titleKey: 'skills.approach.component.title', descKey: 'skills.approach.component.desc' },
    { icon: '📐',  titleKey: 'skills.approach.types.title',     descKey: 'skills.approach.types.desc'     },
    { icon: '🔁',  titleKey: 'skills.approach.review.title',    descKey: 'skills.approach.review.desc'    },
  ];

  return (
    <section id="skills" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', right: '-5%', top: '15%',
        width: '45vw', height: '45vw', maxWidth: '500px', maxHeight: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <SectionHeading
          label={t('skills.label')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>

          {/* ── Left: category cards + skill chips ── */}
          <div>
            {/* Category selector */}
            <div
              className="skill-cat-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.75rem',
                marginBottom: '2.5rem',
              }}
            >
              {SKILL_GROUPS.map((g, i) => (
                <motion.button
                  key={g.key}
                  onClick={() => setActive(i)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    padding: '1rem',
                    borderRadius: '10px',
                    border: `1px solid ${i === active ? 'rgba(0,208,245,0.45)' : 'var(--color-border)'}`,
                    background: i === active
                      ? 'linear-gradient(135deg, rgba(0,208,245,0.1), rgba(124,58,237,0.08))'
                      : 'var(--color-bg-card)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    outline: 'none',
                    transition: 'border-color 0.25s, background 0.25s, box-shadow 0.25s',
                    boxShadow: i === active ? '0 4px 24px rgba(0,208,245,0.12)' : 'none',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  className="glass-card"
                >
                  <span className="glass-btn__shimmer" style={{ opacity: i === active ? 0 : 1 }} />
                  <div style={{
                    fontSize: '1.4rem',
                    marginBottom: '0.5rem',
                    filter: i === active ? 'drop-shadow(0 0 8px rgba(0,208,245,0.5))' : 'none',
                    transition: 'filter 0.3s',
                  }}>
                    {g.icon}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    color: i === active ? 'var(--color-accent)' : 'var(--color-text-primary)',
                    transition: 'color 0.25s',
                  }}>
                    {t(g.labelKey)}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Active group desc */}
            <AnimatePresence mode="wait">
              <motion.div
                key={group.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              >
                <p style={{
                  fontSize: '0.88rem',
                  color: 'var(--color-text-subtle)',
                  marginBottom: '1.5rem',
                  fontStyle: 'italic',
                  borderLeft: '2px solid var(--color-accent)',
                  paddingLeft: '0.9rem',
                }}>
                  {t(group.descKey)}
                </p>

                {/* Skill chip grid */}
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                }}>
                  {group.skills.map((skill, i) => (
                    <SkillChip key={skill.name} skill={skill} index={i} />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Right: what I bring + daily stack ── */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer(0.09, 0.1)}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <motion.p variants={staggerItem} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--color-accent)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '0.25rem',
            }}>
              {t('skills.howIWork')}
            </motion.p>

            {APPROACH.map((item) => (
              <motion.div
                key={item.titleKey}
                variants={staggerItem}
                className="glass-card"
                style={{ padding: '1.2rem 1.4rem', display: 'flex', gap: '1rem', cursor: 'default' }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                <span style={{ fontSize: '1.25rem', flexShrink: 0, marginTop: '1px' }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.93rem', marginBottom: '0.3rem' }}>
                    {t(item.titleKey)}
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--color-text-muted)', lineHeight: 1.65 }}>
                    {t(item.descKey)}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Currently learning */}
            <motion.div variants={staggerItem} style={{
              padding: '1.2rem 1.4rem',
              background: 'linear-gradient(135deg, rgba(0,208,245,0.04), rgba(124,58,237,0.04))',
              border: '1px solid var(--color-border)',
              borderRadius: '12px',
              marginTop: '0.25rem',
            }}>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--color-text-subtle)',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '0.85rem',
              }}>
                {t('skills.exploring')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {LEARNING.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      padding: '0.28rem 0.75rem',
                      background: 'rgba(124,58,237,0.1)',
                      border: '1px solid rgba(124,58,237,0.25)',
                      borderRadius: '6px',
                      color: '#a78bfa',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ── SkillChip ──────────────────────────────────────────────────────────────── */
import { Skill } from '@entities/skill';

interface SkillChipProps {
  skill: Skill;
  index: number;
}

function SkillChip({ skill, index }: SkillChipProps) {
  const isPrimary = skill.tag === 'primary';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.045, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{
        scale: 1.06,
        y: -2,
        transition: { duration: 0.18 },
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.45rem 0.9rem',
        borderRadius: '8px',
        cursor: 'default',
        userSelect: 'none',
        position: 'relative',
        overflow: 'hidden',
        background: isPrimary
          ? 'linear-gradient(135deg, rgba(0,208,245,0.1), rgba(0,208,245,0.05))'
          : 'rgba(255,255,255,0.03)',
        border: `1px solid ${isPrimary ? 'rgba(0,208,245,0.28)' : 'var(--color-border)'}`,
        boxShadow: isPrimary ? '0 2px 12px rgba(0,208,245,0.08)' : 'none',
        transition: 'box-shadow 0.25s, border-color 0.25s',
      }}
    >
      {/* Glass shimmer on hover — inline via CSS class */}
      <span className="glass-btn__shimmer" style={{ opacity: 0.6 }} />

      {/* Icon */}
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        color: isPrimary ? 'var(--color-accent)' : 'var(--color-text-subtle)',
        minWidth: '18px',
        textAlign: 'center',
        lineHeight: 1,
        position: 'relative',
        zIndex: 1,
      }}>
        {skill.icon}
      </span>

      {/* Name */}
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.78rem',
        fontWeight: 500,
        color: isPrimary ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
        letterSpacing: '0.02em',
        position: 'relative',
        zIndex: 1,
      }}>
        {skill.name}
      </span>

      {/* Primary dot indicator */}
      {isPrimary && (
        <span style={{
          width: '4px', height: '4px',
          borderRadius: '50%',
          background: 'var(--color-accent)',
          boxShadow: '0 0 4px rgba(0,208,245,0.8)',
          flexShrink: 0,
          position: 'relative',
          zIndex: 1,
        }} />
      )}
    </motion.div>
  );
}

const LEARNING = ['Docker', 'tRPC', 'Next.js App Router', 'Turborepo'];
