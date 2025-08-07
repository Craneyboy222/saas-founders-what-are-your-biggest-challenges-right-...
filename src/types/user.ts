/* User types */

import { UUID, DateTime } from './common';

/**
 * Represents a registered user in the system.
 */
export interface User {
  id: UUID;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: DateTime;
}