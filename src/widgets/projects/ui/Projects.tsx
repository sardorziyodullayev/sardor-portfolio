import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from '@shared/ui/SectionHeading';
import { ProjectCard } from '@features/project-card/ui/ProjectCard';
import { PROJECTS, Project } from '@entities/project';
import { useT, TranslationKey } from '@shared/lib/i18n';

type FilterKey = 'all' | Project['category'];

const FILTERS: { key: FilterKey; labelKey: TranslationKey }[] = [
  { key: 'all', labelKey: 'projects.filter.all' },
  { key: 'web', labelKey: 'projects.filter.web' },
  { key: 'crm', labelKey: 'projects.filter.crm' },
  { key: 'bot', labelKey: 'projects.filter.bot' },
];

export function Projects() {
  const { t } = useT();
  const [active, setActive] = useState<FilterKey>('all');

  const filtered = active === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === active);

  return (
    <section id="projects" className="section">
      {/* Subtle divider glow */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        transform: 'translateX(-50%)',
        width: '300px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)',
      }} />

      <div className="container">
        <SectionHeading
          label={t('projects.label')}
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        {/* Filter tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '3rem',
          flexWrap: 'wrap',
        }}>
          {FILTERS.map(({ key, labelKey }) => (
            <FilterTab
              key={key}
              label={t(labelKey)}
              isActive={active === key}
              onClick={() => setActive(key)}
            />
          ))}
        </div>

        {/* Card grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: '1.5rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Featured note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          style={{
            textAlign: 'center',
            marginTop: '3rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--color-text-subtle)',
            letterSpacing: '0.08em',
          }}
        >
          {t('projects.note')}
        </motion.p>
      </div>
    </section>
  );
}

interface FilterTabProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

function FilterTab({ label, isActive, onClick }: FilterTabProps) {
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        padding: '0.45rem 1.1rem',
        borderRadius: '7px',
        border: `1px solid ${isActive ? 'rgba(0,208,245,0.45)' : 'var(--color-border)'}`,
        background: isActive ? 'var(--color-accent-dim)' : 'transparent',
        color:  isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        fontWeight: 500,
        letterSpacing: '0.06em',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        outline: 'none',
      }}
    >
      {isActive && (
        <motion.div
          layoutId="filter-pill"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '6px',
            background: 'var(--color-accent-dim)',
            zIndex: -1,
          }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        />
      )}
      {label}
    </button>
  );
}
