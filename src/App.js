// ============================================================
// App.js — Root component: tab routing between Gallery & Weather
// ============================================================
import React, { useState } from 'react';
import Navbar      from './components/Navbar';
import GalleryPage from './components/GalleryPage';
import WeatherPage from './components/WeatherPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('gallery');

  return (
    <div style={styles.app}>
      {/* Ambient background blobs */}
      <div style={styles.blobPurple} />
      <div style={styles.blobGreen}  />

      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main style={styles.main}>
        {activeTab === 'gallery' ? <GalleryPage /> : <WeatherPage />}
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
  },
  main: { position: 'relative', zIndex: 1 },
  /* Decorative ambient glow blobs */
  blobPurple: {
    position: 'fixed',
    top: -200,
    left: -200,
    width: 600,
    height: 600,
    borderRadius: '50%',
    background: 'radial-gradient(circle, #6c63ff18 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
  blobGreen: {
    position: 'fixed',
    bottom: -300,
    right: -200,
    width: 700,
    height: 700,
    borderRadius: '50%',
    background: 'radial-gradient(circle, #43e97b10 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0,
  },
};
