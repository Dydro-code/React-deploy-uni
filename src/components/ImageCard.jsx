// ============================================================
// ImageCard.jsx — Single image card with tags and "More Details"
// ============================================================
import React, { useState } from 'react';

/**
 * Props: image — Pixabay hit object
 */
export default function ImageCard({ image }) {
  const [hovered, setHovered] = useState(false);

  const tags = image.tags
    ? image.tags.split(',').map((t) => t.trim()).slice(0, 3)
    : [];

  return (
    <article
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 20px 48px rgba(108,99,255,0.18)'
          : '0 2px 12px rgba(0,0,0,0.4)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div style={styles.imgWrapper}>
        <img
          src={image.webformatURL}
          alt={image.tags}
          style={styles.img}
          loading="lazy"
        />
        {/* Overlay with size */}
        <div style={styles.overlay}>
          <span style={styles.sizeTag}>
            {image.imageWidth} × {image.imageHeight}
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={styles.body}>
        {/* Tags */}
        <div style={styles.tags}>
          {tags.map((tag) => (
            <span key={tag} style={styles.tag}>#{tag}</span>
          ))}
        </div>

        {/* User */}
        {image.user && (
          <p style={styles.user}>
            <span style={styles.userIcon}>👤</span> {image.user}
          </p>
        )}

        {/* More Details button */}
        <a
          href={image.pageURL}
          target="_blank"
          rel="noopener noreferrer"
          style={styles.detailsBtn}
        >
          More Details ↗
        </a>
      </div>
    </article>
  );
}

const styles = {
  card: {
    background: '#13131a',
    borderRadius: 'var(--r-lg)',
    border: '1px solid #2a2a3a',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease',
    animation: 'fadeUp 0.4s ease both',
  },
  imgWrapper: {
    position: 'relative',
    overflow: 'hidden',
    aspectRatio: '4/3',
    background: '#0d0d14',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  overlay: {
    position: 'absolute',
    bottom: 8,
    right: 8,
  },
  sizeTag: {
    background: 'rgba(0,0,0,0.6)',
    color: '#a09ec0',
    fontSize: '0.72rem',
    padding: '3px 8px',
    borderRadius: 6,
    backdropFilter: 'blur(4px)',
  },
  body: {
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    flex: 1,
  },
  tags: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  tag: {
    background: '#1c1c27',
    color: '#a09ec0',
    fontSize: '0.75rem',
    padding: '3px 9px',
    borderRadius: 99,
    border: '1px solid #2a2a3a',
  },
  user: {
    fontSize: '0.82rem',
    color: '#5a5878',
    display: 'flex',
    alignItems: 'center',
    gap: 5,
  },
  userIcon: { fontSize: '0.7rem' },
  detailsBtn: {
    marginTop: 'auto',
    display: 'inline-block',
    padding: '8px 16px',
    background: 'linear-gradient(135deg, #6c63ff22, #6c63ff11)',
    border: '1px solid #6c63ff55',
    color: '#a78bfa',
    borderRadius: 'var(--r-sm)',
    fontSize: '0.82rem',
    fontWeight: 600,
    transition: 'background 0.2s',
    alignSelf: 'flex-start',
  },
};
