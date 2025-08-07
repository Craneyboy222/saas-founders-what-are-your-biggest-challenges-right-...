export const BACKUP_CONFIG = {
  frequency: 'daily', // Backup frequency: daily, weekly, monthly
  time: '02:00', // Time to perform the backup
  retentionPeriod: 30, // Number of days to retain backups
  storage: 's3', // Backup storage location
  s3: {
    bucket: process.env.S3_BACKUP_BUCKET,
    region: process.env.S3_REGION,
  },
  encryption: true, // Enable encryption for backups
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY
};