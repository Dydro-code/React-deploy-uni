// ============================================================
// SearchBar.jsx — Reusable search input with submit button
// ============================================================
import React, { useState } from 'react';

/**
 * Props:
 *   placeholder  — string
 *   onSearch     — (query: string) => void
 *   loading      — boolean (disables button while fetching)
 *   buttonLabel  — string (default "Search")
 */
export default function SearchBar({
  placeholder = 'Search…',
  onSearch,
  loading = false,
  buttonLabel = 'Search',
}) {
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        style={styles.input}
        disabled={loading}
      />
      <button type="submit" disabled={loading || !value.trim()} style={styles.btn}>
        {loading ? <Spinner /> : buttonLabel}
      </button>
    </form>
  );
}

/* Tiny inline spinner */
function Spinner() {
  return (
    <span
      style={{
        display: 'inline-block',
        width: 16,
        height: 16,
        border: '2px solid #ffffff55',
        borderTopColor: '#fff',
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
      }}
    />
  );
}

const styles = {
  form: {
    display: 'flex',
    gap: '0.5rem',
    width: '100%',
    maxWidth: 560,
  },
  input: {
    flex: 1,
    padding: '12px 18px',
    background: '#1c1c27',
    border: '1px solid #2a2a3a',
    borderRadius: 'var(--r-md)',
    color: '#f0eeff',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s',
  },
  btn: {
    padding: '12px 26px',
    background: 'linear-gradient(135deg, #6c63ff, #a78bfa)',
    color: '#fff',
    fontWeight: 600,
    fontSize: '0.9rem',
    borderRadius: 'var(--r-md)',
    transition: 'opacity 0.2s, transform 0.1s',
    minWidth: 96,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
};
