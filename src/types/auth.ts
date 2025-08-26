/* Authentication types */

/**
 * Represents the payload for user authentication.
 */
export interface AuthPayload {
  username: string;
  password: string;
}

/**
 * Represents a JWT token.
 */
export interface AuthToken {
  token: string;
  expiresIn: number;
}

/**
 * Represents a user session.
 */
export interface UserSession {
  userId: number;
  token: AuthToken;
}