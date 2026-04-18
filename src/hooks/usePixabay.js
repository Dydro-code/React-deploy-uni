// ============================================================
// usePixabay.js — Custom hook for Pixabay image search
// ============================================================
import { useState, useCallback } from 'react';
import axios from 'axios';

const PIXABAY_BASE = 'https://pixabay.com/api/';
const PER_PAGE = 9; // images per page

/**
 * Returns { images, loading, error, totalPages, search }
 * Call search(keyword, page) to fetch images.
 */
export function usePixabay() {
  const [images, setImages]         = useState([]);
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  const search = useCallback(async (keyword, page = 1) => {
    if (!keyword.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.get(PIXABAY_BASE, {
        params: {
          key:      process.env.REACT_APP_PIXABAY_API_KEY,
          q:        keyword,
          image_type: 'photo',
          per_page: PER_PAGE,
          page,
          safesearch: true,
        },
      });

      setImages(data.hits);
      setTotalPages(Math.ceil(data.totalHits / PER_PAGE));
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to fetch images. Check your Pixabay API key.'
      );
      setImages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { images, loading, error, totalPages, search };
}
