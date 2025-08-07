export const EVENT_CONFIG = {
  maxListeners: 10, // Maximum number of listeners per event
  logEvents: true, // Enable logging of events for auditing
  security: {
    csrfProtection: true, // Enable CSRF protection
    xssProtection: true, // Enable XSS protection
  },
  retryPolicy: {
    retries: 3, // Number of retries for failed events
    delay: 2000 // Delay in ms between retries
  }
};