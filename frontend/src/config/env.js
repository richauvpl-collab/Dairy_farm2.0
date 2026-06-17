/**
 * Central API + router config — local XAMPP and cPanel production.
 *
 * Production: https://yubi.co.in/Dairyfarm
 * API:        https://yubi.co.in/Dairyfarm/api
 */

const trimSlash = (value) => String(value || '').replace(/\/+$/, '');

const isBrowser = typeof window !== 'undefined';

function readEnv(key) {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key] !== undefined) {
    return import.meta.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[key] !== undefined) {
    return process.env[key];
  }
  return undefined;
}

function isDevMode() {
  const viteDev = readEnv('DEV');
  if (viteDev === true || viteDev === 'true') return true;
  return readEnv('NODE_ENV') === 'development';
}

/** /Dariy_farm2.0 on local XAMPP */
function detectLocalProjectBase() {
  if (!isBrowser) return '';
  const match = window.location.pathname.match(/^(\/Dariy_farm2\.0)/i);
  return match ? match[1] : '';
}

/** React app basename: /Dairyfarm on server */
export function getRouterBasename() {
  const fromEnv = readEnv('REACT_APP_ROUTER_BASENAME') ?? readEnv('VITE_ROUTER_BASENAME');
  if (fromEnv !== undefined && String(fromEnv).trim() !== '') {
    return trimSlash(String(fromEnv).trim());
  }

  if (isBrowser && /^\/Dairyfarm(\/|$)/i.test(window.location.pathname)) {
    return '/Dairyfarm';
  }

  if (isBrowser && /^\/Dariy_farm2\.0\/frontend(\/|$)/i.test(window.location.pathname)) {
    return '/Dariy_farm2.0/frontend';
  }

  if (isDevMode()) return '';
  return '/Dairyfarm';
}

export function appPath(path = '/') {
  const base = getRouterBasename();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!base) return normalized;
  return `${base}${normalized}`.replace(/\/{2,}/g, '/');
}

/**
 * PHP API base URL.
 * Production default: same-origin /Dairyfarm/api (no CORS issues).
 */
export function getApiBaseUrl() {
  const fromEnv = readEnv('REACT_APP_API_BASE_URL') ?? readEnv('VITE_API_BASE_URL');
  if (fromEnv && String(fromEnv).trim()) {
    return trimSlash(String(fromEnv).trim());
  }

  if (isDevMode()) {
    return 'http://localhost/Dariy_farm2.0/backend/api';
  }

  if (isBrowser) {
    const base = getRouterBasename();
    if (base) {
      return `${window.location.origin}${base}/api`;
    }
    const projectBase = detectLocalProjectBase();
    if (projectBase) {
      return `${window.location.origin}${projectBase}/backend/api`;
    }
    return `${window.location.origin}/Dairyfarm/api`;
  }

  return 'https://yubi.co.in/Dairyfarm/api';
}

/** Legacy index.php style router */
export function getLegacyApiBaseUrl() {
  const fromEnv = readEnv('REACT_APP_LEGACY_API_URL') ?? readEnv('VITE_LEGACY_API_URL');
  if (fromEnv && String(fromEnv).trim()) {
    const url = String(fromEnv).trim();
    return url.endsWith('=') ? url : `${trimSlash(url)}?route=`;
  }

  if (isDevMode()) {
    return 'http://localhost/Dariy_farm2.0/backend/index.php?route=';
  }

  if (isBrowser) {
    const base = getRouterBasename();
    if (base) {
      return `${window.location.origin}${base}/legacy-api.php?route=`;
    }
    return `${window.location.origin}/Dairyfarm/legacy-api.php?route=`;
  }

  return 'https://yubi.co.in/Dairyfarm/legacy-api.php?route=';
}

export function apiEndpoint(file) {
  const path = String(file || '').replace(/^\//, '');
  return `${getApiBaseUrl()}/${path}`;
}

export const APP_LOGIN_PATH =
  readEnv('REACT_APP_LOGIN_PATH') ?? readEnv('VITE_LOGIN_PATH') ?? '/muktifarm/admin/login';
