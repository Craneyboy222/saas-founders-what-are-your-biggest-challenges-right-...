/* Configuration */

/**
 * Loads and provides application configuration values.
 */
export const config = {
  environment: process.env.NODE_ENV || 'development',
  apiBaseUrl: process.env.API_BASE_URL || 'https://api.example.com',
  logLevel: process.env.LOG_LEVEL || 'info',
  featureFlags: {
    enableBetaFeatures: process.env.ENABLE_BETA_FEATURES === 'true'
  }
};