// ============================================================
// Shared UI — ErrorMessage & LoadingSpinner
// ============================================================
import React from 'react';

/* ---- Error message banner ---- */
export function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <div style={errorStyles.wrap} role="alert">
      <span style={errorStyles.icon}>⚠️</span>
      <p style={errorStyles.text}>{message}</p>
    </div>
  );
}

const errorStyles = {
  wrap: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    padding: '14px 18px',
    background: '#2a1520',
    border: '1px solid #ff658455',
    borderRadius: 'var(--r-md)',
    animation: 'fadeUp 0.3s ease',
    maxWidth: 560,
  },
  icon: { fontSize: '1.1rem', flexShrink: 0, paddingTop: 2 },
  text: { color: '#ff9999', fontSize: '0.9rem', lineHeight: 1.5 },
};

/* ---- Full-width loading spinner ---- */
export function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div style={spinnerStyles.wrap}>
      <div style={spinnerStyles.ring} />
      <p style={spinnerStyles.label}>{label}</p>
    </div>
  );
}

const spinnerStyles = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3rem',
  },
  ring: {
    width: 48,
    height: 48,
    border: '3px solid #2a2a3a',
    borderTopColor: '#6c63ff',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },
  label: { color: '#5a5878', fontSize: '0.88rem' },
};
