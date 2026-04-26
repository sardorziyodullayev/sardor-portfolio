import { useT, LANGS, Lang } from '@shared/lib/i18n';

interface LanguageSwitcherProps {
  variant?: 'inline' | 'stacked';
}

export function LanguageSwitcher({ variant = 'inline' }: LanguageSwitcherProps) {
  const { lang, setLang } = useT();

  return (
    <div
      role="group"
      aria-label="Language"
      style={{
        display: 'inline-flex',
        gap: '2px',
        padding: '3px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid var(--color-border)',
        borderRadius: '8px',
        ...(variant === 'stacked' ? { width: '100%', justifyContent: 'space-between' } : {}),
      }}
    >
      {LANGS.map(({ code, label }) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            onClick={() => setLang(code as Lang)}
            aria-pressed={isActive}
            style={{
              padding: '0.3rem 0.55rem',
              borderRadius: '5px',
              border: 'none',
              background: isActive ? 'var(--color-accent-dim)' : 'transparent',
              color: isActive ? 'var(--color-accent)' : 'var(--color-text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              cursor: 'pointer',
              transition: 'background 0.2s, color 0.2s',
              ...(variant === 'stacked' ? { flex: 1 } : {}),
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-primary)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
              }
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
