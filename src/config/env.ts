interface EnvConfig {
  apiUrl: string;
  apiTimeout: number;
  enableAnalytics: boolean;
  enableErrorTracking: boolean;
  appEnv: 'development' | 'production' | 'test';
  appVersion: string;
}

function getEnvVar(key: string, defaultValue: string = ''): string {
  const value = import.meta.env[key];
  if (value === undefined || value === '') {
    if (defaultValue) {
      return defaultValue;
    }
    if (import.meta.env.DEV) {
      console.warn(`Environment variable ${key} is not set`);
    }
  }
  return value || defaultValue;
}

export const env: EnvConfig = {
  apiUrl: getEnvVar('VITE_API_URL', 'http://localhost:3000/api'),
  apiTimeout: parseInt(getEnvVar('VITE_API_TIMEOUT', '30000'), 10),
  enableAnalytics: getEnvVar('VITE_ENABLE_ANALYTICS', 'true') === 'true',
  enableErrorTracking: getEnvVar('VITE_ENABLE_ERROR_TRACKING', 'true') === 'true',
  appEnv: (getEnvVar('VITE_APP_ENV', 'development') as 'development' | 'production' | 'test'),
  appVersion: getEnvVar('VITE_APP_VERSION', '1.0.0'),
};

export const isDevelopment = env.appEnv === 'development';
export const isProduction = env.appEnv === 'production';
export const isTest = env.appEnv === 'test';

