export const ENV = {
  APP_ENV: import.meta.env.VITE_APP_ENV || 'development',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  APP_TITLE: import.meta.env.VITE_APP_TITLE || 'BudTrack',
  IS_DEV: import.meta.env.VITE_APP_ENV === 'development',
  IS_PROD: import.meta.env.VITE_APP_ENV === 'production',
} as const;
