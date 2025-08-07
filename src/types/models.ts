export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

export interface Customer {
  id: string;
  userId: string;
  name: string;
  email: string;
  segment: string;
  createdAt: Date;
}

export interface Campaign {
  id: string;
  userId: string;
  name: string;
  description: string;
  segment: string;
  status: string;
  createdAt: Date;
}

export interface Analytics {
  id: string;
  userId: string;
  campaignId: string;
  metric: string;
  value: number;
  timestamp: Date;
}

export interface Integration {
  id: string;
  userId: string;
  platform: string;
  apiKey: string;
  createdAt: Date;
}