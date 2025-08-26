/* Configuration */

export const config = {
  databaseUrl: process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/familyapp',
  jwtSecret: process.env.JWT_SECRET || 'your-secure-secret',
  aws: {
    bucketName: process.env.AWS_BUCKET_NAME || 'familyapp-bucket',
    region: process.env.AWS_REGION || 'us-east-1'
  },
  emailService: {
    apiKey: process.env.EMAIL_API_KEY || 'your-email-service-api-key'
  }
};