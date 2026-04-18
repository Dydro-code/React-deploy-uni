// ============================================================
// WeatherCard.jsx — Displays weather data for a given city
// ============================================================
import React from 'react';

/* Map OpenWeather condition codes to emoji icons */
function getWeatherIcon(code) {
  if (code >= 200 && code < 300) return '⛈';
  if (code >= 300 && code < 400) return '🌦';
  if (code >= 500 && code < 600) return '🌧';
  if (code >= 600 && code < 700) return '❄️';
  if (code >= 700 && code < 800) return '🌫';
  if (code === 800)               return '☀️';
  if (code === 801)               return '🌤';
  if (code === 802)               return '⛅';
  return '☁️';
}

/* Map condition code to a gradient */
function getBgGradient(code) {
  if (code === 800 || code === 801) return 'linear-gradient(135deg, #1a3a5c 0%, #0f2a45 100%)';
  if (code >= 500 && code < 600)    return 'linear-gradient(135deg, #1a2a3a 0%, #0f1f2e 100%)';
  if (code >= 600 && code < 700)    return 'linear-gradient(135deg, #2a2a4a 0%, #1a1a35 100%)';
  if (code >= 200 && code < 300)    return 'linear-gradient(135deg, #1a1a2e 0%, #0e0e1a 100%)';
  return 'linear-gradient(135deg, #1e1e2e 0%, #13131f 100%)';
}

/**
 * Props: weather — OpenWeather API response object
 */
export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const { name, sys, main, weather: conditions, wind, visibility } = weather;
  const cond   = conditions[0];
  const icon   = getWeatherIcon(cond.id);
  const bg     = getBgGradient(cond.id);
  const tempC  = Math.round(main.temp);
  const feelsC = Math.round(main.feels_like);
  const time   = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const stats = [
    { label: 'Humidity',    value: `${main.humidity}%`,             icon: '💧' },
    { label: 'Wind',        value: `${Math.round(wind.speed)} m/s`, icon: '🌬' },
    { label: 'Feels like',  value: `${feelsC}°C`,                   icon: '🌡' },
    { label: 'Pressure',    value: `${main.pressure} hPa`,          icon: '🔵' },
    { label: 'Visibility',  value: `${((visibility || 0) / 1000).toFixed(1)} km`, icon: '👁' },
    { label: 'Min / Max',   value: `${Math.round(main.temp_min)}° / ${Math.round(main.temp_max)}°`, icon: '📊' },
  ];

  return (
    <div style={{ ...styles.card, background: bg }}>
      {/* Header row */}
      <div style={styles.header}>
        <div>
          <h2 style={styles.city}>
            {name}
            {sys?.country && (
              <span style={styles.country}>, {sys.country}</span>
            )}
          </h2>
          <p style={styles.time}>{time} local time</p>
        </div>
        <div style={styles.iconWrap}>{icon}</div>
      </div>

      {/* Temperature */}
      <div style={styles.tempRow}>
        <span style={styles.temp}>{tempC}°</span>
        <div style={styles.condBlock}>
          <span style={styles.condMain}>{cond.main}</span>
          <span style={styles.condDesc}>{cond.description}</span>
        </div>
      </div>

      {/* Stats grid */}
      <div style={styles.statsGrid}>
        {stats.map(({ label, value, icon: si }) => (
          <div key={label} style={styles.statCell}>
            <span style={styles.statIcon}>{si}</span>
            <span style={styles.statValue}>{value}</span>
            <span style={styles.statLabel}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  card: {
    borderRadius: 'var(--r-xl)',
    border: '1px solid #ffffff0f',
    padding: '2rem',
    maxWidth: 600,
    width: '100%',
    animation: 'fadeUp 0.45s ease both',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '1.5rem',
  },
  city: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: '1.7rem',
    letterSpacing: '-0.03em',
    color: '#f0eeff',
  },
  country: {
    color: '#a09ec0',
    fontWeight: 400,
  },
  time: {
    color: '#5a5878',
    fontSize: '0.82rem',
    marginTop: 4,
  },
  iconWrap: {
    fontSize: '3.5rem',
    lineHeight: 1,
  },
  tempRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '1.25rem',
    marginBottom: '2rem',
  },
  temp: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: '5rem',
    lineHeight: 1,
    color: '#f0eeff',
    letterSpacing: '-0.05em',
  },
  condBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    paddingBottom: 8,
  },
  condMain: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: '#d0cef5',
  },
  condDesc: {
    fontSize: '0.85rem',
    color: '#a09ec0',
    textTransform: 'capitalize',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1px',
    background: '#ffffff08',
    borderRadius: 'var(--r-md)',
    overflow: 'hidden',
    border: '1px solid #ffffff0a',
  },
  statCell: {
    background: '#ffffff05',
    padding: '14px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  statIcon: { fontSize: '1.1rem' },
  statValue: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: '1rem',
    color: '#f0eeff',
  },
  statLabel: { fontSize: '0.72rem', color: '#5a5878', textTransform: 'uppercase', letterSpacing: '0.06em' },
};
