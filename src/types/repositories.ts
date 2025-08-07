import { User, Customer, Campaign, Analytics, Integration } from './models';

export interface UserRepository {
  createUser(user: User): Promise<User>;
  findUserByEmail(email: string): Promise<User | null>;
}

export interface CustomerRepository {
  createCustomer(customer: Customer): Promise<Customer>;
  findCustomersByUserId(userId: string): Promise<Customer[]>;
}

export interface CampaignRepository {
  createCampaign(campaign: Campaign): Promise<Campaign>;
  findCampaignById(id: string): Promise<Campaign | null>;
}

export interface AnalyticsRepository {
  logAnalytics(analytics: Analytics): Promise<Analytics>;
  getAnalyticsByCampaignId(campaignId: string): Promise<Analytics[]>;
}

export interface IntegrationRepository {
  addIntegration(integration: Integration): Promise<Integration>;
  listIntegrationsByUserId(userId: string): Promise<Integration[]>;
}