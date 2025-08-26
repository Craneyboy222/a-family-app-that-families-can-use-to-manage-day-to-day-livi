export const API_VERSION = 'v1';
export const BASE_API_PATH = `/api/${API_VERSION}`;
export const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
export const JWT_EXPIRATION = '1h';
export const PASSWORD_SALT_ROUNDS = 10;
export const MAX_UPLOAD_SIZE = '10MB';
export const SUPPORT_EMAIL = 'support@familyapp.com';