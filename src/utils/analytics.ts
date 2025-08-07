/* Analytics utilities */

/**
 * Sends custom event data to an analytics service.
 * @param eventName - The name of the event.
 * @param data - The event data to send.
 */
export function trackEvent(eventName: string, data: Record<string, any>): void {
  try {
    // Replace with actual analytics service call
    console.log('Tracking event:', eventName, data);
    // Example: mixpanel.track(eventName, data);
  } catch (error) {
    console.error('Failed to track event:', error);
  }
}