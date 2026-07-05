export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto',
};

export const THEME_STORAGE_KEY = 'noteflow-theme';

export const AUTH_TOKEN_KEY = 'noteflow-auth-token';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';