export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
};

export type Customer = {
  id: string;
  userId: string;
  name: string;
  email: string;
  segment: string;
  createdAt: Date;
};

export type Campaign = {
  id: string;
  userId: string;
  name: string;
  description: string;
  segment: string;
  status: string;
  createdAt: Date;
};

export type Analytics = {
  id: string;
  userId: string;
  campaignId: string;
  metric: string;
  value: number;
  timestamp: Date;
};

export type Integration = {
  id: string;
  userId: string;
  platform: string;
  apiKey: string;
  createdAt: Date;
};