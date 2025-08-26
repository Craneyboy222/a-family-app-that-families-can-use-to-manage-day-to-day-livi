/* Backup configuration */
export const BACKUP_CONFIG = {
  schedule: '0 2 * * *', // Daily at 2 AM
  storageService: 'AWS S3',
  bucketName: 'family-app-backups',
  retentionDays: 30,
  encryption: true,
  notificationEmail: 'admin@familyapp.com'
};