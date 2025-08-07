ALTER TABLE Users ADD CONSTRAINT chk_users_email CHECK (email ~* '^.+@.+$');
ALTER TABLE Customers ADD CONSTRAINT chk_customers_email CHECK (email ~* '^.+@.+$');
ALTER TABLE Campaigns ADD CONSTRAINT chk_campaigns_status CHECK (status IN ('draft', 'active', 'completed'));
ALTER TABLE Analytics ADD CONSTRAINT chk_analytics_value CHECK (value >= 0);