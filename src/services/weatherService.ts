import axios from 'axios'

/** Free forecast service; needs no key. Its terms ask for credit to Open-Meteo.com. */
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

export interface CurrentWeather {
  /** Local time of the reading, e.g. "2026-12-12T11:15". */
  time: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  /** WMO weather code. */
  code: number
  high: number
  low: number
}

interface ForecastResponse {
  current: {
    time: string
    temperature_2m: number
    apparent_temperature: number
    relative_humidity_2m: number
    wind_speed_10m: number
    weather_code: number
  }
  daily: { temperature_2m_max: number[]; temperature_2m_min: number[] }
}

/** Weather now, and today's high and low, at a place. */
export async function getCurrentWeather(latitude: number, longitude: number, signal?: AbortSignal): Promise<CurrentWeather> {
  const { data } = await axios.get<ForecastResponse>(WEATHER_URL, {
    signal,
    timeout: 15_000,
    params: {
      latitude,
      longitude,
      current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code',
      daily: 'temperature_2m_max,temperature_2m_min',
      forecast_days: 1,
      timezone: 'auto',
    },
  })
  const { current, daily } = data
  return {
    time: current.time,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    code: current.weather_code,
    high: daily.temperature_2m_max[0],
    low: daily.temperature_2m_min[0],
  }
}
