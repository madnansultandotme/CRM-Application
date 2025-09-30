export interface Campaign {
  id: string;
  name: string;
  type: CampaignType;
  status: CampaignStatus;
  audienceFilter: ContactFilter;
  content: CampaignContent;
  scheduledDate?: Date;
  sentDate?: Date;
  createdById: string;
  createdByName: string;
  results?: CampaignResults;
  createdAt: Date;
  updatedAt: Date;
}

export type CampaignType = 'Email' | 'SMS' | 'Drip';
export type CampaignStatus = 'Draft' | 'Scheduled' | 'Sending' | 'Sent' | 'Completed' | 'Failed';

export interface CampaignContent {
  subject?: string; // For email campaigns
  message: string;
  template?: string;
  attachments?: string[];
}

export interface CampaignResults {
  totalSent: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
  unsubscribed: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
}

export interface DripCampaign extends Campaign {
  sequence: DripStep[];
}

export interface DripStep {
  id: string;
  order: number;
  delayDays: number;
  content: CampaignContent;
  isActive: boolean;
}

import { ContactFilter } from './contact.model';