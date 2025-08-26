import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost/familyapp';
export const AWS_S3_BUCKET = process.env.AWS_S3_BUCKET || 'your_s3_bucket';
export const AWS_REGION = process.env.AWS_REGION || 'us-east-1';
export const OAUTH_CLIENT_ID = process.env.OAUTH_CLIENT_ID || 'your_oauth_client_id';
export const OAUTH_CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET || 'your_oauth_client_secret';