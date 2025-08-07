/* Phone utilities */

/**
 * Formats a phone number to international format.
 * @param phoneNumber - The phone number to format.
 * @param countryCode - The country code, e.g., 'US'.
 * @returns The formatted phone number.
 */
import libphonenumber from 'google-libphonenumber';

export function formatPhoneNumber(phoneNumber: string, countryCode: string): string {
  const phoneUtil = libphonenumber.PhoneNumberUtil.getInstance();
  try {
    const number = phoneUtil.parseAndKeepRawInput(phoneNumber, countryCode);
    return phoneUtil.format(number, libphonenumber.PhoneNumberFormat.INTERNATIONAL);
  } catch (error) {
    console.error('Invalid phone number:', error);
    return phoneNumber;
  }
}