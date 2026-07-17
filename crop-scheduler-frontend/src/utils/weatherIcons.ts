import type { WeatherIconName } from '@/types/weather';

const weatherIconMap: Record<string, WeatherIconName> = {
  Clear: 'weather-sunny',
  Clouds: 'weather-cloudy',
  Rain: 'weather-rainy',
  Drizzle: 'weather-pouring',
  Thunderstorm: 'weather-lightning-rainy',
  Mist: 'weather-fog',
  Fog: 'weather-fog',
  Haze: 'weather-hazy',
  Smoke: 'weather-fog',
  Dust: 'weather-fog',
  Sand: 'weather-fog',
  Ash: 'weather-fog',
  Squall: 'weather-windy',
  Tornado: 'weather-tornado',
  Snow: 'weather-snowy',
};

export function getWeatherIcon(condition: string): WeatherIconName {
  return weatherIconMap[condition] ?? 'weather-partly-cloudy';
}
