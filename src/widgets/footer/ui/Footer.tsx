import { motion } from 'framer-motion';
import { useT, TranslationKey } from '@shared/lib/i18n';

const FOOTER_LINKS: { href: string; key: TranslationKey }[] = [
  { href: '#about',    key: 'nav.about'    },
  { href: '#projects', key: 'nav.projects' },
  { href: '#skills',   key: 'nav.skills'   },
  { href: '#contact',  key: 'nav.contact'  },
];

export function Footer() {
  const { t } = useT();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--color-border)',
      padding: '2.5rem 0',
    }}>
      <div className="container footer-inner" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        {/* Left */}
        <div>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--color-text-subtle)',
            letterSpacing: '0.06em',
          }}>
            © {year} Sardor Ziyodullayev · {t('footer.builtWith')}
          </p>
        </div>

        {/* Center nav */}
        <div className="footer-links-hide" style={{ display: 'flex', gap: '2rem' }}>
          {FOOTER_LINKS.map(({ href, key }) => (
            <a
              key={href}
              href={href}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                color: 'var(--color-text-subtle)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-accent)')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-subtle)')}
            >
              {t(key)}
            </a>
          ))}
        </div>

        {/* Back to top */}
        <motion.button
          onClick={scrollTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.45rem 0.9rem',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: '6px',
            color: 'var(--color-text-subtle)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,208,245,0.4)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-accent)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-subtle)';
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 9.5V2.5M2.5 6l3.5-3.5L9.5 6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {t('footer.top')}
        </motion.button>
      </div>
    </footer>
  );
}
