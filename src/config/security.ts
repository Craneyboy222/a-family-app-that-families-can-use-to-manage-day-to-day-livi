export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const JWT_EXPIRATION = '1h';
export const BCRYPT_SALT_ROUNDS = 10;
export const CORS_ALLOWED_ORIGINS = ['https://example.com'];
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
export const RATE_LIMIT_MAX_REQUESTS = 100;