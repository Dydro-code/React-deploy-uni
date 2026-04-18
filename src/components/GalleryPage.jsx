// ============================================================
// GalleryPage.jsx — Image search page
// ============================================================
import React, { useState } from 'react';
import SearchBar     from './SearchBar';
import ImageGallery  from './ImageGallery';
import { ErrorMessage, LoadingSpinner } from './Shared';
import { usePixabay } from '../hooks/usePixabay';

export default function GalleryPage() {
  const { images, loading, error, totalPages, search } = usePixabay();
  const [currentKeyword, setCurrentKeyword] = useState('');
  const [currentPage, setCurrentPage]       = useState(1);

  /* Handle a new keyword search (reset to page 1) */
  const handleSearch = (keyword) => {
    setCurrentKeyword(keyword);
    setCurrentPage(1);
    search(keyword, 1);
  };

  /* Handle pagination */
  const handlePageChange = (page) => {
    setCurrentPage(page);
    search(currentKeyword, page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section style={styles.page}>
      {/* Page header */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          Image <span style={styles.accent}>Gallery</span>
        </h1>
        <p style={styles.subtitle}>
          Search millions of free photos powered by Pixabay
        </p>
        <SearchBar
          placeholder="mountains, city, abstract…"
          onSearch={handleSearch}
          loading={loading}
        />
      </div>

      {/* States */}
      {error && <ErrorMessage message={error} />}
      {loading && <LoadingSpinner label="Fetching images…" />}

      {/* Results heading */}
      {!loading && images.length > 0 && (
        <p style={styles.resultInfo}>
          Showing page <strong>{currentPage}</strong> of{' '}
          <strong>{totalPages}</strong> for &ldquo;{currentKeyword}&rdquo;
        </p>
      )}

      {/* Empty state */}
      {!loading && !error && images.length === 0 && (
        <div style={styles.empty}>
          <span style={styles.emptyIcon}>🔍</span>
          <p>Enter a keyword above to search for images</p>
        </div>
      )}

      {/* Gallery + pagination */}
      {!loading && (
        <ImageGallery
          images={images}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      )}
    </section>
  );
}

const styles = {
  page: { padding: '2.5rem 2rem', maxWidth: 1200, margin: '0 auto' },
  hero: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '2.5rem',
  },
  title: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
    letterSpacing: '-0.04em',
    color: '#f0eeff',
  },
  accent: { color: '#6c63ff' },
  subtitle: { color: '#a09ec0', fontSize: '1rem', marginBottom: '0.5rem' },
  resultInfo: {
    color: '#5a5878',
    fontSize: '0.85rem',
    marginBottom: '1.25rem',
  },
  empty: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '5rem 2rem',
    color: '#5a5878',
    fontSize: '0.95rem',
  },
  emptyIcon: { fontSize: '3rem' },
};
