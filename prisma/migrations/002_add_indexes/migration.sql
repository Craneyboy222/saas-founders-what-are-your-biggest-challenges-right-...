CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_customers_email ON Customers(email);
CREATE INDEX idx_campaigns_userId ON Campaigns(userId);
CREATE INDEX idx_analytics_campaignId ON Analytics(campaignId);