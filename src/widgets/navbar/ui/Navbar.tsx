import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { useMediaQuery, breakpoints } from '@shared/lib/hooks/useMediaQuery';
import { useT, TranslationKey } from '@shared/lib/i18n';
import { LanguageSwitcher } from '@shared/ui/LanguageSwitcher';

const NAV_LINKS: { href: string; key: TranslationKey }[] = [
  { href: '#about',    key: 'nav.about'    },
  { href: '#projects', key: 'nav.projects' },
  { href: '#skills',   key: 'nav.skills'   },
  { href: '#contact',  key: 'nav.contact'  },
];

export function Navbar() {
  const { t } = useT();
  const [hidden,  setHidden]  = useState(false);
  const [atTop,   setAtTop]   = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useMediaQuery(breakpoints.md);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(latest > prev && latest > 80 && !menuOpen);
    setAtTop(latest < 20);
  });

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        animate={hidden ? { y: '-100%' } : { y: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: '0 clamp(1.25rem, 5vw, 3.5rem)',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: (atTop && !menuOpen) ? 'transparent' : 'rgba(9,9,14,0.92)',
          backdropFilter: (atTop && !menuOpen) ? 'none' : 'blur(24px) saturate(180%)',
          borderBottom: (atTop && !menuOpen) ? 'none' : '1px solid var(--color-border)',
          transition: 'background 0.35s ease, backdrop-filter 0.35s ease',
        }}
      >
        {/* ── Logo ── */}
        <motion.a
          href="#"
          onClick={closeMenu}
          initial={{ opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.55 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.1rem',
            letterSpacing: '-0.02em',
            color: 'var(--color-text-primary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            textDecoration: 'none',
          }}
        >
          <span style={{ color: 'var(--color-accent)' }}>SZ</span>
          <span style={{ color: 'var(--color-text-subtle)', fontWeight: 400, fontSize: '0.8rem' }}>/ dev</span>
        </motion.a>

        {/* ── Desktop nav ── */}
        {!isMobile && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.55 }}
            style={{ display: 'flex', gap: '1.8rem', alignItems: 'center' }}
          >
            {NAV_LINKS.map(({ href, key }) => (
              <DesktopNavLink key={href} href={href} label={t(key)} />
            ))}
            <LanguageSwitcher />
            <a
              href="mailto:sardorziyodullayev@gmail.com"
              className="glass-btn"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.08em',
                color: 'var(--color-accent)',
                padding: '0.38rem 0.95rem',
                borderColor: 'rgba(0,208,245,0.35)',
              }}
            >
              <span className="glass-btn__shimmer" />
              <span className="glass-btn__content">{t('nav.hireMe')}</span>
            </a>
          </motion.nav>
        )}

        {/* ── Mobile hamburger ── */}
        {isMobile && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={menuOpen}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '5px',
              zIndex: 110,
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 0 ? { rotate: 45,  y: 7,  opacity: 1 }
                    : i === 1 ? { opacity: 0 }
                    :           { rotate: -45, y: -7, opacity: 1 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.28, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  display: 'block',
                  width: i === 1 ? '18px' : '24px',
                  height: '2px',
                  background: menuOpen ? 'var(--color-accent)' : 'var(--color-text-primary)',
                  borderRadius: '2px',
                  transformOrigin: 'center',
                  transition: 'background 0.25s',
                }}
              />
            ))}
          </motion.button>
        )}
      </motion.header>

      {/* ── Mobile fullscreen menu ── */}
      <AnimatePresence>
        {isMobile && menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              style={{
                position: 'fixed', inset: 0,
                background: 'rgba(9,9,14,0.6)',
                backdropFilter: 'blur(4px)',
                zIndex: 98,
              }}
            />

            {/* Slide-in panel */}
            <motion.nav
              key="mobile-nav"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'fixed',
                top: 0, right: 0, bottom: 0,
                width: 'min(320px, 85vw)',
                background: 'rgba(11,11,18,0.97)',
                backdropFilter: 'blur(30px)',
                borderLeft: '1px solid var(--color-border)',
                zIndex: 99,
                display: 'flex',
                flexDirection: 'column',
                padding: '5rem 2rem 2.5rem',
                gap: '0.5rem',
              }}
            >
              {NAV_LINKS.map(({ href, key }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.07, duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 700,
                    fontSize: '1.6rem',
                    color: 'var(--color-text-muted)',
                    textDecoration: 'none',
                    padding: '0.7rem 0',
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'color 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-primary)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
                >
                  {t(key)}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M4 8h8M9 5l3 3-3 3" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.a>
              ))}

              {/* Language switcher in mobile menu */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.32, duration: 0.35 }}
                style={{ marginTop: '1.25rem' }}
              >
                <LanguageSwitcher variant="stacked" />
              </motion.div>

              {/* CTA in mobile menu */}
              <motion.a
                href="mailto:sardorziyodullayev@gmail.com"
                onClick={closeMenu}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.35 }}
                className="glass-btn glass-btn--primary"
                style={{
                  marginTop: '0.75rem',
                  justifyContent: 'center',
                  fontSize: '0.95rem',
                }}
              >
                <span className="glass-btn__shimmer" />
                <span className="glass-btn__content">{t('nav.hireMe')} →</span>
              </motion.a>

              {/* Footer in drawer */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                style={{
                  marginTop: 'auto',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  color: 'var(--color-text-subtle)',
                  letterSpacing: '0.08em',
                }}
              >
                sardorziyodullayev@gmail.com
              </motion.p>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function DesktopNavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.88rem',
        fontWeight: 500,
        color: 'var(--color-text-muted)',
        textDecoration: 'none',
        transition: 'color 0.2s',
      }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-primary)')}
      onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-muted)')}
    >
      {label}
    </a>
  );
}
