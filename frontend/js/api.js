/**
 * api.js — All backend API calls for Dehradun Crowd Forecast
 * Uses Open-Meteo free weather API (no key required)
 */

const BASE = window.location.port === '5500' || window.location.port === ''
  ? 'http://localhost:3000'
  : '';

// ─── WEATHER ──────────────────────────────────
export async function fetchWeather() {
  // Open-Meteo: free, no API key
  const url = 'https://api.open-meteo.com/v1/forecast' +
    '?latitude=30.3165&longitude=78.0322' +
    '&current=temperature_2m,weathercode,windspeed_10m,relativehumidity_2m,apparent_temperature' +
    '&hourly=temperature_2m,precipitation_probability,weathercode,windspeed_10m' +
    '&daily=weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset' +
    '&timezone=Asia%2FKolkata&forecast_days=3';

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Weather API failed');
    const data = await res.json();

    const wc = data.current?.weathercode ?? 0;
    const condition = wcToCondition(wc);
    const icon = conditionIcon(condition);

    return {
      temperature: Math.round(data.current?.temperature_2m ?? 22),
      feelsLike: Math.round(data.current?.apparent_temperature ?? 20),
      humidity: data.current?.relativehumidity_2m ?? 60,
      windspeed: Math.round(data.current?.windspeed_10m ?? 10),
      weathercode: wc,
      condition,
      icon,
      daily: data.daily,
      hourly: data.hourly
    };
  } catch (err) {
    console.warn('Weather fallback:', err.message);
    return { temperature: 22, humidity: 65, windspeed: 8, condition: 'sunny', icon: '☀️', feelsLike: 20 };
  }
}

function wcToCondition(wc) {
  if (wc >= 95) return 'rainy';
  if (wc >= 61) return 'rainy';
  if (wc >= 51) return 'rainy';
  if (wc >= 45) return 'foggy';
  if (wc >= 3)  return 'cloudy';
  return 'sunny';
}

function conditionIcon(c) {
  return { sunny: '☀️', cloudy: '⛅', rainy: '🌧️', foggy: '🌫️' }[c] || '☀️';
}

// ─── PLACES ───────────────────────────────────
export async function fetchPlaces(params = {}) {
  try {
    const q = new URLSearchParams({
      category: params.category || 'all',
      hour: params.hour ?? new Date().getHours(),
      weather: params.weather || 'sunny'
    });
    const res = await fetch(`${BASE}/api/places?${q}`);
    return await res.json();
  } catch {
    return null; // Caller handles fallback
  }
}

export async function fetchPlace(id, params = {}) {
  try {
    const q = new URLSearchParams({ hour: params.hour ?? 12, weather: params.weather || 'sunny' });
    const res = await fetch(`${BASE}/api/places/${id}?${q}`);
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchForecast(id, weather = 'sunny') {
  try {
    const res = await fetch(`${BASE}/api/forecast/${id}?weather=${weather}`);
    return await res.json();
  } catch {
    return null;
  }
}

export async function fetchStats(weather = 'sunny') {
  try {
    const res = await fetch(`${BASE}/api/stats?weather=${weather}`);
    return await res.json();
  } catch {
    return { openCount: 8, totalPlaces: 8, avgCrowd: 45, leastCrowded: 'FRI' };
  }
}
