// ============================================================
// useWeather.js — Custom hook for OpenWeatherMap API
// ============================================================
import { useState, useCallback } from 'react';
import axios from 'axios';

const WEATHER_BASE = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Returns { weather, loading, error, fetchWeather }
 * Call fetchWeather(cityName) to load data.
 */
export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const { data } = await axios.get(WEATHER_BASE, {
        params: {
          q:     city,
          appid: process.env.REACT_APP_WEATHER_API_KEY,
          units: 'metric', // Celsius
        },
      });
      setWeather(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setError(`City "${city}" not found. Please check the spelling.`);
      } else {
        setError(
          err.response?.data?.message ||
          'Failed to fetch weather. Check your OpenWeather API key.'
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, loading, error, fetchWeather };
}
