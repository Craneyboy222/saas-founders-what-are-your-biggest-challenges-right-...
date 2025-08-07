/* Authentication types */

/**
 * Payload for user registration.
 */
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

/**
 * Payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Response from authentication APIs.
 */
export interface AuthResponse {
  token: string;
  userId: string;
}