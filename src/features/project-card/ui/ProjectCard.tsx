import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Project } from '@entities/project';
import { useT } from '@shared/lib/i18n';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const { t } = useT();
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]),  { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]),  { stiffness: 300, damping: 30 });
  const scale   = useSpring(hovered ? 1.025 : 1,                     { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width  - 0.5);
    y.set((e.clientY - rect.top)  / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  const categoryColors: Record<Project['category'], string> = {
    web: 'var(--color-accent)',
    bot: 'var(--color-violet)',
    crm: '#f59e0b',
  };

  const categoryLabels: Record<Project['category'], string> = {
    web: 'Web',
    bot: 'Bot',
    crm: 'CRM',
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: 'preserve-3d',
        perspective: 800,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
    >
      <div
        className="project-card-inner"
        style={{
          position: 'relative',
          background: 'var(--color-bg-card)',
          border: `1px solid ${hovered ? 'var(--color-border-hover)' : 'var(--color-border)'}`,
          borderRadius: '14px',
          padding: '1.8rem',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          boxShadow: hovered ? 'var(--shadow-card-hover)' : 'var(--shadow-card)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
          cursor: 'default',
          overflow: 'hidden',
        }}
      >
        {/* Top accent glow line */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${categoryColors[project.category]}, transparent)`,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.35s',
        }} />

        {/* Header row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            fontWeight: 500,
            letterSpacing: '0.12em',
            color: categoryColors[project.category],
            background: `${categoryColors[project.category]}18`,
            border: `1px solid ${categoryColors[project.category]}35`,
            padding: '0.2rem 0.65rem',
            borderRadius: '5px',
            textTransform: 'uppercase',
          }}>
            {categoryLabels[project.category]}
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--color-text-subtle)',
                transition: 'color 0.2s',
                display: 'flex',
                alignItems: 'center',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-subtle)')}
            >
              <ExternalLinkIcon />
            </a>
          )}
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1.25rem',
          color: 'var(--color-text-primary)',
          lineHeight: 1.2,
        }}>
          {project.titleKey ? t(project.titleKey) : project.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: '0.9rem',
          color: 'var(--color-text-muted)',
          lineHeight: 1.72,
          flexGrow: 1,
        }}>
          {t(project.descKey)}
        </p>

        {/* Impact */}
        <div style={{
          padding: '0.75rem 1rem',
          background: 'rgba(0,208,245,0.05)',
          border: '1px solid rgba(0,208,245,0.12)',
          borderRadius: '8px',
          fontSize: '0.82rem',
          color: 'var(--color-text-muted)',
          lineHeight: 1.6,
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'flex-start',
        }}>
          <span style={{ color: 'var(--color-accent)', fontWeight: 700, flexShrink: 0 }}>↑</span>
          <span>{t(project.impactKey)}</span>
        </div>

        {/* Tech stack badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M7 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1V9M10 2h4m0 0v4m0-4L7 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
