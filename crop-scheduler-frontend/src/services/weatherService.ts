import axios, { isAxiosError } from 'axios';

import type { WeatherCoordinates, WeatherData, WeatherError } from '@/types/weather';
import { getWeatherIcon } from '@/utils/weatherIcons';

const OPENWEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
const WEATHER_TIMEOUT_MS = 10000;

type OpenWeatherResponse = {
  name?: string;
  weather?: {
    main?: string;
    description?: string;
  }[];
  main?: {
    temp?: number;
    feels_like?: number;
    humidity?: number;
    pressure?: number;
  };
  wind?: {
    speed?: number;
  };
  visibility?: number;
  sys?: {
    sunrise?: number;
    sunset?: number;
  };
};

export class WeatherServiceError extends Error {
  type: WeatherError['type'];

  constructor(type: WeatherError['type'], message: string) {
    super(message);
    this.name = 'WeatherServiceError';
    this.type = type;
  }
}

function formatTemperature(value?: number) {
  return typeof value === 'number' ? `${Math.round(value)}°C` : '--';
}

function formatWindSpeed(value?: number) {
  return typeof value === 'number' ? `${value.toFixed(1)} m/s` : '--';
}

function formatVisibility(value?: number) {
  return typeof value === 'number' ? `${(value / 1000).toFixed(1)} km` : '--';
}

function formatTime(value?: number) {
  if (typeof value !== 'number') {
    return '--';
  }

  return new Date(value * 1000).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatUpdatedTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function normalizeCondition(response: OpenWeatherResponse) {
  const main = response.weather?.[0]?.main?.trim();
  const description = response.weather?.[0]?.description?.trim();

  if (description) {
    return description.charAt(0).toUpperCase() + description.slice(1);
  }

  return main || 'Weather unavailable';
}

function validateWeatherResponse(response: OpenWeatherResponse) {
  if (
    !response ||
    typeof response.main?.temp !== 'number' ||
    typeof response.main?.humidity !== 'number' ||
    !response.weather?.[0]?.main
  ) {
    throw new WeatherServiceError('invalid-response', 'Weather data is not available right now.');
  }
}

export function getUnavailableWeather(message = 'Weather unavailable'): WeatherData {
  return {
    temperature: '--',
    condition: message,
    city: 'Weather unavailable',
    humidity: '--',
    windSpeed: '--',
    feelsLike: '--',
    pressure: '--',
    visibility: '--',
    sunrise: '--',
    sunset: '--',
    icon: 'weather-partly-cloudy',
    lastUpdated: '--',
    source: 'fallback',
    isOffline: false,
  };
}

export async function fetchWeather(coordinates: WeatherCoordinates): Promise<WeatherData> {
  const apiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY?.trim();

  if (!apiKey) {
    throw new WeatherServiceError('missing-api-key', 'Weather API key is missing.');
  }

  try {
    const { data } = await axios.get<OpenWeatherResponse>(OPENWEATHER_URL, {
      params: {
        lat: coordinates.latitude,
        lon: coordinates.longitude,
        units: 'metric',
        appid: apiKey,
      },
      timeout: WEATHER_TIMEOUT_MS,
    });

    validateWeatherResponse(data);

    const weatherMain = data.weather?.[0]?.main || '';

    return {
      temperature: formatTemperature(data.main?.temp),
      condition: normalizeCondition(data),
      city: data.name || 'Current Location',
      humidity: typeof data.main?.humidity === 'number' ? `${data.main.humidity}%` : '--',
      windSpeed: formatWindSpeed(data.wind?.speed),
      feelsLike: formatTemperature(data.main?.feels_like),
      pressure: typeof data.main?.pressure === 'number' ? `${data.main.pressure} hPa` : '--',
      visibility: formatVisibility(data.visibility),
      sunrise: formatTime(data.sys?.sunrise),
      sunset: formatTime(data.sys?.sunset),
      icon: getWeatherIcon(weatherMain),
      lastUpdated: formatUpdatedTime(),
      source: 'live',
      isOffline: false,
    };
  } catch (error) {
    if (error instanceof WeatherServiceError) {
      throw error;
    }

    if (isAxiosError(error)) {
      if (error.code === 'ECONNABORTED') {
        throw new WeatherServiceError('api-timeout', 'Weather request timed out.');
      }

      if (!error.response) {
        throw new WeatherServiceError('offline', 'Internet connection is unavailable.');
      }

      throw new WeatherServiceError('api-error', 'Weather service is unavailable right now.');
    }

    throw new WeatherServiceError('unknown', 'Unable to load weather right now.');
  }
}
