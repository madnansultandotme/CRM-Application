export interface Deal {
  id: string;
  title: string;
  stage: DealStage;
  value: number;
  probability: number;
  expectedCloseDate: Date;
  actualCloseDate?: Date;
  ownerId: string;
  ownerName: string;
  contactId: string;
  contact?: Contact;
  companyId?: string;
  company?: Company;
  pipelineId: string;
  notes?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  activities: DealActivity[];
}

export interface Pipeline {
  id: string;
  name: string;
  type: PipelineType;
  stages: DealStage[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type PipelineType = 'B2B' | 'B2C' | 'Partner' | 'Custom';

export interface DealStage {
  id: string;
  name: string;
  order: number;
  probability: number;
  color: string;
}

export interface DealActivity {
  id: string;
  type: ActivityType;
  title: string;
  description?: string;
  date: Date;
  userId: string;
  userName: string;
}

export interface DealFilter {
  search?: string;
  stages?: string[];
  ownerId?: string;
  pipelineId?: string;
  valueRange?: {
    min: number;
    max: number;
  };
  dateRange?: {
    start: Date;
    end: Date;
  };
}

import { Contact, Company, ActivityType } from './contact.model';