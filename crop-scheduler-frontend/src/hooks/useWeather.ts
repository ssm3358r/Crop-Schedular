import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';

import { getFarmLocation } from '@/constants/farmLocation';
import type { FarmAddress } from '@/constants/farmLocation';
import {
  fetchWeather,
  getUnavailableWeather,
  WeatherServiceError,
} from '@/services/weatherService';
import type { WeatherData, WeatherError } from '@/types/weather';

const WEATHER_CACHE_KEY = 'latest-farm-weather';
const WEATHER_REFRESH_INTERVAL_MS = 30 * 60 * 1000;

let lastFetchAt = 0;

function weatherError(type: WeatherError['type'], message: string): WeatherError {
  return { type, message };
}

function isWeatherError(error: unknown): error is WeatherError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'type' in error &&
    'message' in error &&
    typeof (error as WeatherError).type === 'string' &&
    typeof (error as WeatherError).message === 'string'
  );
}

async function readCachedWeather() {
  const cached = await AsyncStorage.getItem(WEATHER_CACHE_KEY);

  if (!cached) {
    return null;
  }

  return JSON.parse(cached) as WeatherData;
}

function applyCachedState(weather: WeatherData, isOffline = false): WeatherData {
  return {
    ...weather,
    source: 'cache',
    isOffline,
  };
}

export function useWeather(farmAddress?: Partial<FarmAddress> | null) {
  const [weather, setWeather] = useState<WeatherData>(() => getUnavailableWeather());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<WeatherError | null>(null);
  const inFlightRef = useRef(false);
  const weatherSourceRef = useRef(weather.source);

  useEffect(() => {
    weatherSourceRef.current = weather.source;
  }, [weather.source]);

  const loadCachedWeather = useCallback(async (isOffline = false) => {
    try {
      const cached = await readCachedWeather();

      if (cached) {
        setWeather(applyCachedState(cached, isOffline));
        return true;
      }
    } catch {
      await AsyncStorage.removeItem(WEATHER_CACHE_KEY);
    }

    return false;
  }, []);

  const refreshWeather = useCallback(
    async (force = true) => {
      if (inFlightRef.current) {
        return;
      }

      const now = Date.now();

      if (!force && weatherSourceRef.current === 'live' && now - lastFetchAt < WEATHER_REFRESH_INTERVAL_MS) {
        return;
      }

      inFlightRef.current = true;
      setRefreshing(force);
      setError(null);

      try {
        const farmLocation = await getFarmLocation(farmAddress);

        const weatherForFarm = await fetchWeather(farmLocation);
        const nextWeather = {
          ...weatherForFarm,
          city: farmLocation.village,
        };

        lastFetchAt = Date.now();
        setWeather(nextWeather);
        await AsyncStorage.setItem(WEATHER_CACHE_KEY, JSON.stringify(nextWeather));
      } catch (caughtError) {
        const nextError =
          caughtError instanceof WeatherServiceError
            ? weatherError(caughtError.type, caughtError.message)
            : isWeatherError(caughtError)
              ? caughtError
              : weatherError('unknown', 'Unable to load weather right now.');

        setError(nextError);

        const hasCache = await loadCachedWeather(nextError.type === 'offline');

        if (!hasCache) {
          const fallback = getUnavailableWeather(nextError.message || 'Weather unavailable');
          setWeather(fallback);
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
        inFlightRef.current = false;
      }
    },
    [farmAddress?.district, farmAddress?.state, farmAddress?.village, loadCachedWeather]
  );

  useEffect(() => {
    let isMounted = true;

    async function hydrateWeather() {
      await loadCachedWeather();

      if (isMounted) {
        await refreshWeather(false);
      }
    }

    hydrateWeather();

    return () => {
      isMounted = false;
    };
  }, [loadCachedWeather, refreshWeather]);

  useFocusEffect(
    useCallback(() => {
      refreshWeather(false);
    }, [refreshWeather])
  );

  useEffect(() => {
    const intervalId = setInterval(() => {
      refreshWeather(false);
    }, WEATHER_REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, [refreshWeather]);

  return {
    weather,
    loading,
    refreshing,
    error,
    refreshWeather,
  };
}
