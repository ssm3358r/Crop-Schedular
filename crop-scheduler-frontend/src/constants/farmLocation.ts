import type { WeatherCoordinates } from '@/types/weather';

export type FarmLocation = WeatherCoordinates & {
  village: string;
  district: string;
  state: string;
  country: string;
};

export const DEFAULT_FARM_LOCATION: FarmLocation = {
  latitude: 21.8335,
  longitude: 75.6145,
  village: 'Khargone',
  district: 'Khargone',
  state: 'Madhya Pradesh',
  country: 'India',
};

export async function getFarmLocation(): Promise<FarmLocation> {
  // TODO:
  // Replace DEFAULT_FARM_LOCATION with the farmer farm location
  // received from the Django API.
  return DEFAULT_FARM_LOCATION;
}
