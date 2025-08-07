/* Common types */

/**
 * UUID type for unique identifiers.
 */
export type UUID = string;

/**
 * DateTime type for date and time values.
 */
export type DateTime = string;

/**
 * Represents a notification in the system.
 */
export interface Notification {
  id: UUID;
  message: string;
  read: boolean;
  createdAt: DateTime;
}