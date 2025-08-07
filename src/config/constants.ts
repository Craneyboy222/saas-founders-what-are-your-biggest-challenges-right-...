/* Constants configuration */
export const APP_NAME = 'Enterprise Marketing Platform';
export const SUPPORT_EMAIL = 'support@example.com';
export const BASE_API_URL = '/api';
export const JWT_SECRET = process.env.JWT_SECRET || 'default_jwt_secret';
export const TOKEN_EXPIRATION = '1h';
export const SMTP_HOST = 'smtp.sendgrid.net';
export const SMTP_PORT = 587;
export const SMTP_USER = process.env.SMTP_USER || 'sendgrid_user';
export const SMTP_PASS = process.env.SMTP_PASS || 'sendgrid_pass';
export const MAX_LOGIN_ATTEMPTS = 5;
export const LOGIN_ATTEMPT_DELAY = 300000; // in milliseconds (5 minutes)
export const SUPPORTED_SAAS_PLATFORMS = ['Salesforce', 'HubSpot', 'Mailchimp'];