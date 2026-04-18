// ============================================================
// WeatherPage.jsx — Weather lookup page
// ============================================================
import React from 'react';
import SearchBar  from './SearchBar';
import WeatherCard from './WeatherCard';
import { ErrorMessage, LoadingSpinner } from './Shared';
import { useWeather } from '../hooks/useWeather';

/* Quick-access city chips */
const QUICK_CITIES = ['Casablanca', 'Paris', 'London', 'New York', 'Tokyo', 'Dubai'];

export default function WeatherPage() {
  const { weather, loading, error, fetchWeather } = useWeather();

  return (
    <section style={styles.page}>
      {/* Page header */}
      <div style={styles.hero}>
        <h1 style={styles.title}>
          Weather <span style={styles.accent}>Forecast</span>
        </h1>
        <p style={styles.subtitle}>
          Real-time conditions for any city, powered by OpenWeatherMap
        </p>
        <SearchBar
          placeholder="Enter a city name…"
          onSearch={fetchWeather}
          loading={loading}
          buttonLabel="Get Weather"
        />

        {/* Quick city chips */}
        <div style={styles.chips}>
          {QUICK_CITIES.map((city) => (
            <button
              key={city}
              style={styles.chip}
              onClick={() => fetchWeather(city)}
              disabled={loading}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* States */}
      {error   && <ErrorMessage message={error} />}
      {loading && <LoadingSpinner label="Fetching weather data…" />}

      {/* Empty state */}
      {!loading && !error && !weather && (
        <div style={styles.empty}>
          <span style={styles.emptyIcon}>🌍</span>
          <p>Search for a city to see the current weather</p>
        </div>
      )}

      {/* Weather card */}
      {!loading && weather && <WeatherCard weather={weather} />}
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
  accent: { color: '#43e97b' },
  subtitle: { color: '#a09ec0', fontSize: '1rem', marginBottom: '0.5rem' },
  chips: { display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' },
  chip: {
    padding: '6px 14px',
    background: '#1c1c27',
    border: '1px solid #2a2a3a',
    borderRadius: 99,
    color: '#a09ec0',
    fontSize: '0.82rem',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    transition: 'all 0.15s',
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
