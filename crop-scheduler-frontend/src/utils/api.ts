import Constants from 'expo-constants';
import { Platform } from 'react-native';
import axios from 'axios';

const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

function getExpoHostAddress() {
  const hostUri =
    ((Constants.expoConfig as { hostUri?: string } | null)?.hostUri ??
      (Constants as unknown as { manifest2?: { extra?: { expoGo?: { debuggerHost?: string } } } }).manifest2?.extra
        ?.expoGo?.debuggerHost ??
      '')
      .split(':')[0]
      .trim();

  return hostUri || null;
}

function getExpoHostApiUrl() {
  const hostAddress = getExpoHostAddress();

  if (!hostAddress) {
    return null;
  }

  return `http://${hostAddress}:8000/api`;
}

function getWebLocalApiUrl() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') {
    return null;
  }

  const host = window.location.hostname;

  if (host === 'localhost' || host === '127.0.0.1') {
    return 'http://127.0.0.1:8000/api';
  }

  return `http://${host}:8000/api`;
}

function normalizeConfiguredApiUrl() {
  if (!configuredApiUrl) {
    return null;
  }

  const isLoopbackUrl = /127\.0\.0\.1|localhost/.test(configuredApiUrl);

  if (Platform.OS === 'web') {
    return getWebLocalApiUrl() || configuredApiUrl;
  }

  // In Expo Go on Android or a physical device, localhost points to the device,
  // so prefer the current LAN host discovered from Expo when possible.
  if (Platform.OS === 'android' && isLoopbackUrl) {
    return getExpoHostApiUrl() || configuredApiUrl;
  }

  return configuredApiUrl;
}

function getDefaultApiUrl() {
  if (Platform.OS === 'web') {
    return getWebLocalApiUrl() || 'http://127.0.0.1:8000/api';
  }

  if (Platform.OS === 'android') {
    return getExpoHostApiUrl() || 'http://10.0.2.2:8000/api';
  }

  return getExpoHostApiUrl() || 'http://127.0.0.1:8000/api';
}

export const apiBaseUrl =
  normalizeConfiguredApiUrl() ||
  Constants.expoConfig?.extra?.apiUrl ||
  getDefaultApiUrl();

export const api = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
  withCredentials: true,
});

export function setApiAccessToken(token: string | null) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
}
