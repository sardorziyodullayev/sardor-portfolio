import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '@shared/ui/SectionHeading';
import { ContactForm } from '@features/contact-form/ui/ContactForm';
import { staggerContainer, staggerItem } from '@shared/lib/animations';
import { useScrollReveal } from '@shared/lib/hooks/useScrollReveal';
import { useT } from '@shared/lib/i18n';

const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/sardorziyodullayev',
    icon: GitHubIcon,
    username: '@sardorziyodullayev',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/sardorziyodullayev',
    icon: LinkedInIcon,
    username: 'Sardor Ziyodullayev',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/sar_dorziyodullayev',
    icon: TelegramIcon,
    username: '@sar_dorziyodullayev',
  },
] as const;

export function Contact() {
  const { t } = useT();
  const { ref, controls } = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="contact" className="section" style={{ position: 'relative' }}>
      {/* Top gradient accent */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        transform: 'translateX(-50%)',
        width: '300px',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)',
      }} />

      {/* Bottom glow */}
      <div style={{
        position: 'absolute',
        left: '50%',
        bottom: '-80px',
        transform: 'translateX(-50%)',
        width: '500px',
        height: '300px',
        background: 'radial-gradient(ellipse, rgba(0,208,245,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        <SectionHeading
          label={t('contact.label')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Left: info + social */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerContainer(0.1)}
            style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
          >
            {/* Direct email */}
            <motion.div variants={staggerItem}>
              <p style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-text-subtle)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}>
                {t('contact.emailLabel')}
              </p>
              <a
                href="mailto:sardorziyodullayev@gmail.com"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                  fontWeight: 700,
                  color: 'var(--color-accent)',
                  transition: 'opacity 0.2s',
                  wordBreak: 'break-all',
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
              >
                sardorziyodullayev@gmail.com
              </a>
            </motion.div>

            {/* Availability badge */}
            <motion.div variants={staggerItem}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.55rem 1.1rem',
                background: 'rgba(34,197,94,0.08)',
                border: '1px solid rgba(34,197,94,0.2)',
                borderRadius: '999px',
              }}>
                <span style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#22c55e',
                  boxShadow: '0 0 6px #22c55e',
                  animation: 'pulse 2s ease-in-out infinite',
                }} />
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: '#22c55e',
                  letterSpacing: '0.06em',
                }}>
                  {t('contact.available')}
                </span>
              </div>

              <style>{`
                @keyframes pulse {
                  0%, 100% { opacity: 1; }
                  50%       { opacity: 0.4; }
                }
              `}</style>
            </motion.div>

            {/* Location */}
            <motion.div variants={staggerItem} style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1.5a4.5 4.5 0 00-4.5 4.5c0 3 4.5 8.5 4.5 8.5S12.5 9 12.5 6A4.5 4.5 0 008 1.5z" stroke="var(--color-text-subtle)" strokeWidth="1.3"/>
                <circle cx="8" cy="6" r="1.5" stroke="var(--color-text-subtle)" strokeWidth="1.3"/>
              </svg>
              <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
                {t('contact.location')}
              </span>
            </motion.div>

            {/* Social links */}
            <motion.div variants={staggerItem} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {SOCIAL_LINKS.map(({ label, href, icon: Icon, username }) => (
                <SocialLink key={label} label={label} href={href} icon={Icon} username={username} />
              ))}
            </motion.div>

            {/* Response time note */}
            <motion.p variants={staggerItem} style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: 'var(--color-text-subtle)',
              lineHeight: 1.6,
              letterSpacing: '0.04em',
              borderLeft: '2px solid var(--color-border)',
              paddingLeft: '1rem',
            }}>
              {t('contact.responseTime')}<br />
              {t('contact.urgent')}
            </motion.p>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
            style={{
              background: 'var(--color-bg-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: '16px',
              padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            }}
          >
            <p style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.2rem',
              marginBottom: '1.75rem',
              color: 'var(--color-text-primary)',
            }}>
              {t('contact.sendMessage')}
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Social link ─────────────────────────────────────────────────────────────
interface SocialLinkProps {
  label: string;
  href: string;
  icon: () => React.ReactElement;
  username: string;
}

function SocialLink({ label, href, icon: Icon, username }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="social-glass"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
        padding: '0.85rem 1.1rem',
        background: 'var(--color-bg-card)',
        border: '1px solid var(--color-border)',
        borderRadius: '10px',
        color: 'var(--color-text-primary)',
        textDecoration: 'none',
        position: 'relative',
        transition: 'border-color 0.25s, background 0.25s, transform 0.25s, box-shadow 0.25s',
      }}
      whileHover={{
        borderColor: 'rgba(0,208,245,0.4)',
        x: 5,
        boxShadow: '0 6px 28px rgba(0,208,245,0.1)',
        transition: { duration: 0.22 },
      }}
    >
      <span style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}>
        <Icon />
      </span>
      <div>
        <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{label}</div>
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--color-text-subtle)',
        }}>
          {username}
        </div>
      </div>
      <svg style={{ marginLeft: 'auto', color: 'var(--color-text-subtle)' }} width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7h8M7.5 4l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </motion.a>
  );
}

// ─── Icons ────────────────────────────────────────────────────────────────────
function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.833.941z"/>
    </svg>
  );
}
