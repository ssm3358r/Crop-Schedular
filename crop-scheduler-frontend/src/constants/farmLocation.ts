import axios from 'axios';

import type { WeatherCoordinates } from '@/types/weather';

export type FarmLocation = WeatherCoordinates & {
  village: string;
  district: string;
  state: string;
  country: string;
};

export type FarmAddress = Pick<FarmLocation, 'village' | 'district' | 'state' | 'country'>;

type GeocodingResult = {
  lat: number;
  lon: number;
  name?: string;
  state?: string;
  country?: string;
};

const OPENWEATHER_GEOCODING_URL = 'https://api.openweathermap.org/geo/1.0/direct';

export const DEFAULT_FARM_LOCATION: FarmLocation = {
  latitude: 21.8335,
  longitude: 75.6145,
  village: 'Khargone',
  district: 'Khargone',
  state: 'Madhya Pradesh',
  country: 'India',
};

export async function getFarmLocation(address?: Partial<FarmAddress> | null): Promise<FarmLocation> {
  const village = address?.village?.trim();
  const district = address?.district?.trim();
  const state = address?.state?.trim();
  const country = address?.country?.trim() || 'India';
  const apiKey = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY?.trim();

  if (!apiKey || (!village && !district && !state)) {
    return DEFAULT_FARM_LOCATION;
  }

  try {
    const query = [village, district, state, country].filter(Boolean).join(',');
    const { data } = await axios.get<GeocodingResult[]>(OPENWEATHER_GEOCODING_URL, {
      params: { q: query, limit: 1, appid: apiKey },
      timeout: 10000,
    });
    const result = data[0];

    if (!result || typeof result.lat !== 'number' || typeof result.lon !== 'number') {
      return DEFAULT_FARM_LOCATION;
    }

    return {
      latitude: result.lat,
      longitude: result.lon,
      village: village || result.name || DEFAULT_FARM_LOCATION.village,
      district: district || result.name || DEFAULT_FARM_LOCATION.district,
      state: state || result.state || DEFAULT_FARM_LOCATION.state,
      country: result.country || country,
    };
  } catch {
    return DEFAULT_FARM_LOCATION;
  }
}
