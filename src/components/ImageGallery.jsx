// ============================================================
// ImageGallery.jsx — Responsive grid + pagination
// ============================================================
import React from 'react';
import ImageCard from './ImageCard';

/**
 * Props:
 *   images      — array of Pixabay hits
 *   totalPages  — number
 *   currentPage — number
 *   onPageChange— (page: number) => void
 */
export default function ImageGallery({
  images,
  totalPages,
  currentPage,
  onPageChange,
}) {
  if (!images.length) return null;

  // Show at most 7 page buttons
  const pageWindow = buildPageWindow(currentPage, totalPages);

  return (
    <div>
      {/* Grid */}
      <div style={styles.grid}>
        {images.map((img, i) => (
          <div key={img.id} style={{ animationDelay: `${i * 55}ms` }}>
            <ImageCard image={img} />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          <PagBtn
            label="←"
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
          />

          {pageWindow.map((p, i) =>
            p === '…' ? (
              <span key={`ellipsis-${i}`} style={styles.ellipsis}>…</span>
            ) : (
              <PagBtn
                key={p}
                label={p}
                active={p === currentPage}
                onClick={() => onPageChange(p)}
              />
            )
          )}

          <PagBtn
            label="→"
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          />
        </div>
      )}
    </div>
  );
}

/* ---- Helper: page-window builder ---- */
function buildPageWindow(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [];
  pages.push(1);
  if (current > 3) pages.push('…');
  for (let p = Math.max(2, current - 1); p <= Math.min(total - 1, current + 1); p++) {
    pages.push(p);
  }
  if (current < total - 2) pages.push('…');
  pages.push(total);
  return pages;
}

/* ---- Pagination button ---- */
function PagBtn({ label, active, disabled, onClick }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles.pagBtn,
        ...(active ? styles.pagBtnActive : {}),
        ...(disabled ? styles.pagBtnDisabled : {}),
      }}
    >
      {label}
    </button>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.25rem',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.4rem',
    marginTop: '2.5rem',
    flexWrap: 'wrap',
  },
  pagBtn: {
    padding: '7px 14px',
    background: '#1c1c27',
    border: '1px solid #2a2a3a',
    borderRadius: 'var(--r-sm)',
    color: '#a09ec0',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: '0.88rem',
    cursor: 'pointer',
    transition: 'all 0.15s',
    minWidth: 38,
  },
  pagBtnActive: {
    background: 'linear-gradient(135deg, #6c63ff, #a78bfa)',
    border: '1px solid transparent',
    color: '#fff',
  },
  pagBtnDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
  ellipsis: {
    color: '#5a5878',
    padding: '0 4px',
    userSelect: 'none',
  },
};
