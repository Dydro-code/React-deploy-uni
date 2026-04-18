// ============================================================
// Navbar.jsx — Top navigation bar with tab switching
// ============================================================
import React from 'react';

const NAV_ITEMS = [
  { id: 'gallery', label: '🖼  Gallery' },
  { id: 'weather', label: '🌤  Weather' },
];

export default function Navbar({ activeTab, onTabChange }) {
  return (
    <nav style={styles.nav}>
      {/* Brand */}
      <div style={styles.brand}>
        <span style={styles.brandAccent}>Axios</span>
        <span style={styles.brandSub}>App</span>
      </div>

      {/* Tabs */}
      <div style={styles.tabs}>
        {NAV_ITEMS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            style={{
              ...styles.tab,
              ...(activeTab === id ? styles.tabActive : {}),
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    alignItems: 'center',
    gap: '2rem',
    padding: '0 2rem',
    height: '64px',
    background: 'rgba(10,10,15,0.85)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid #2a2a3a',
  },
  brand: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: '1.25rem',
    letterSpacing: '-0.03em',
  },
  brandAccent: { color: '#6c63ff' },
  brandSub: { color: '#f0eeff', marginLeft: 3 },
  tabs: { display: 'flex', gap: '0.25rem' },
  tab: {
    padding: '6px 18px',
    borderRadius: '99px',
    background: 'transparent',
    color: '#a09ec0',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: '0.9rem',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  tabActive: {
    background: '#1c1c27',
    color: '#f0eeff',
    boxShadow: '0 0 0 1px #6c63ff55',
  },
};
