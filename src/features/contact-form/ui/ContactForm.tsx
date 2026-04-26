import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useT, TranslationKey } from '@shared/lib/i18n';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: TranslationKey;
  email?: TranslationKey;
  subject?: TranslationKey;
  message?: TranslationKey;
}

type FormState = 'idle' | 'loading' | 'success' | 'error';

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim())
    errors.name = 'form.error.name';
  if (!values.email.trim())
    errors.email = 'form.error.email.required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'form.error.email.invalid';
  if (!values.subject.trim())
    errors.subject = 'form.error.subject';
  if (!values.message.trim() || values.message.trim().length < 20)
    errors.message = 'form.error.message';
  return errors;
}

const INITIAL: FormValues = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const { t } = useT();
  const [values,  setValues]  = useState<FormValues>(INITIAL);
  const [errors,  setErrors]  = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [state,   setState]   = useState<FormState>('idle');

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched[field]) {
      const next = validate({ ...values, [field]: value });
      setErrors((e) => ({ ...e, [field]: next[field] }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((tt) => ({ ...tt, [field]: true }));
    const next = validate(values);
    setErrors((e) => ({ ...e, [field]: next[field] }));
  };

  const handleSubmit = async () => {
    const allTouched = Object.fromEntries(
      (Object.keys(values) as (keyof FormValues)[]).map((k) => [k, true])
    );
    setTouched(allTouched);
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setState('loading');
    try {
      // Replace with your real endpoint — Formspree / EmailJS / your own API
      await new Promise((resolve) => setTimeout(resolve, 1600));
      setState('success');
      setValues(INITIAL);
      setTouched({});
    } catch {
      setState('error');
    }
  };

  if (state === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{
          padding: '3rem 2rem',
          textAlign: 'center',
          background: 'var(--color-bg-card)',
          border: '1px solid rgba(0,208,245,0.25)',
          borderRadius: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          alignItems: 'center',
        }}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
          style={{
            width: '52px', height: '52px', borderRadius: '50%',
            background: 'rgba(0,208,245,0.12)', border: '1px solid rgba(0,208,245,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.4rem',
          }}
        >
          ✓
        </motion.div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700 }}>
          {t('form.success.title')}
        </h3>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', maxWidth: '340px', lineHeight: 1.7 }}>
          {t('form.success.body')}
        </p>
        <button
          onClick={() => setState('idle')}
          style={{
            marginTop: '0.5rem',
            padding: '0.6rem 1.4rem',
            background: 'transparent',
            border: '1px solid var(--color-border)',
            borderRadius: '7px',
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            cursor: 'pointer',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-accent)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-accent)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--color-border)';
            (e.currentTarget as HTMLButtonElement).style.color = 'var(--color-text-muted)';
          }}
        >
          {t('form.success.again')}
        </button>
      </motion.div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
        <Field label={t('form.field.name')}  id="name"  value={values.name}  error={errors.name}
          touched={!!touched.name}  placeholder={t('form.placeholder.name')}
          onChange={(v) => handleChange('name', v)} onBlur={() => handleBlur('name')} />
        <Field label={t('form.field.email')} id="email" type="email" value={values.email} error={errors.email}
          touched={!!touched.email} placeholder={t('form.placeholder.email')}
          onChange={(v) => handleChange('email', v)} onBlur={() => handleBlur('email')} />
      </div>

      <Field label={t('form.field.subject')} id="subject" value={values.subject} error={errors.subject}
        touched={!!touched.subject} placeholder={t('form.placeholder.subject')}
        onChange={(v) => handleChange('subject', v)} onBlur={() => handleBlur('subject')} />

      <Field label={t('form.field.message')} id="message" type="textarea" value={values.message} error={errors.message}
        touched={!!touched.message}
        placeholder={t('form.placeholder.message')}
        onChange={(v) => handleChange('message', v)} onBlur={() => handleBlur('message')} />

      <AnimatePresence>
        {state === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{
              fontSize: '0.85rem', color: '#f87171',
              padding: '0.6rem 1rem',
              background: 'rgba(248,113,113,0.08)',
              border: '1px solid rgba(248,113,113,0.2)',
              borderRadius: '7px',
            }}
          >
            {t('form.error.banner')}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleSubmit}
        disabled={state === 'loading'}
        whileHover={state !== 'loading' ? { y: -2, boxShadow: '0 8px 32px rgba(0,208,245,0.3)' } : {}}
        whileTap={state !== 'loading' ? { scale: 0.98 } : {}}
        style={{
          padding: '0.9rem 2.2rem',
          background: state === 'loading' ? 'rgba(0,208,245,0.5)' : 'var(--color-accent)',
          color: '#000',
          border: 'none',
          borderRadius: '8px',
          fontFamily: 'var(--font-body)',
          fontWeight: 600,
          fontSize: '0.95rem',
          cursor: state === 'loading' ? 'not-allowed' : 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.6rem',
          alignSelf: 'flex-start',
          transition: 'background 0.2s',
        }}
      >
        {state === 'loading' ? <><Spinner /> {t('form.sending')}</> : <>{t('form.send')} <SendIcon /></>}
      </motion.button>
    </div>
  );
}

/* ── Field ────────────────────────────────────────────────────────────────── */
interface FieldProps {
  label: string;
  id: string;
  value: string;
  error?: TranslationKey;
  touched: boolean;
  placeholder?: string;
  type?: 'text' | 'email' | 'textarea';
  onChange: (v: string) => void;
  onBlur: () => void;
}

function Field({ label, id, value, error, touched, placeholder, type = 'text', onChange, onBlur }: FieldProps) {
  const { t } = useT();
  const hasError = touched && !!error;
  const baseStyle: React.CSSProperties = {
    width: '100%',
    padding: '0.75rem 1rem',
    background: 'var(--color-bg-card)',
    border: `1px solid ${hasError ? 'rgba(248,113,113,0.5)' : 'var(--color-border)'}`,
    borderRadius: '8px',
    color: 'var(--color-text-primary)',
    fontFamily: 'var(--font-body)',
    fontSize: '0.92rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    resize: type === 'textarea' ? 'vertical' : undefined,
    minHeight: type === 'textarea' ? '140px' : undefined,
  };

  const onFocusStyle = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.style.borderColor = 'rgba(0,208,245,0.4)';
    el.style.boxShadow   = '0 0 0 3px rgba(0,208,245,0.08)';
  };
  const onBlurStyle = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.style.borderColor = hasError ? 'rgba(248,113,113,0.5)' : 'var(--color-border)';
    el.style.boxShadow   = 'none';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
      <label htmlFor={id} style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '0.72rem',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: hasError ? '#f87171' : 'var(--color-text-muted)',
      }}>
        {label}
      </label>

      {type === 'textarea' ? (
        <textarea
          id={id} value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          onFocus={(e) => onFocusStyle(e.target as HTMLTextAreaElement)}
          onBlurCapture={(e) => onBlurStyle(e.target as HTMLTextAreaElement)}
          style={baseStyle}
        />
      ) : (
        <input
          id={id} type={type} value={value} placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          onFocus={(e) => onFocusStyle(e.target as HTMLInputElement)}
          onBlurCapture={(e) => onBlurStyle(e.target as HTMLInputElement)}
          style={baseStyle}
        />
      )}

      <AnimatePresence>
        {hasError && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            style={{ fontSize: '0.78rem', color: '#f87171', margin: 0 }}
          >
            {error && t(error)}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function SendIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Spinner() {
  return (
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
      style={{ display: 'inline-block', width: '14px', height: '14px' }}
    >
      <svg viewBox="0 0 14 14" fill="none" width="14" height="14">
        <circle cx="7" cy="7" r="5.5" stroke="rgba(0,0,0,0.25)" strokeWidth="2" />
        <path d="M7 1.5A5.5 5.5 0 0112.5 7" stroke="#000" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </motion.span>
  );
}
