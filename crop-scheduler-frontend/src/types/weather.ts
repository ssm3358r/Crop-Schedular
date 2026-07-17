import type MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

export type WeatherIconName = keyof typeof MaterialCommunityIcons.glyphMap;

export type WeatherSource = 'live' | 'cache' | 'fallback';

export type WeatherData = {
  temperature: string;
  condition: string;
  city: string;
  humidity: string;
  windSpeed: string;
  feelsLike: string;
  pressure: string;
  visibility: string;
  sunrise: string;
  sunset: string;
  icon: WeatherIconName;
  lastUpdated: string;
  source: WeatherSource;
  isOffline: boolean;
};

export type WeatherErrorType =
  | 'permission-denied'
  | 'location-unavailable'
  | 'offline'
  | 'missing-api-key'
  | 'api-timeout'
  | 'invalid-response'
  | 'api-error'
  | 'unknown';

export type WeatherError = {
  type: WeatherErrorType;
  message: string;
};

export type WeatherCoordinates = {
  latitude: number;
  longitude: number;
};
