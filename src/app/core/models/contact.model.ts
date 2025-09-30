export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  companyId?: string;
  company?: Company;
  status: ContactStatus;
  notes?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  activities: ContactActivity[];
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  size: CompanySize;
  website?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ContactStatus = 'Lead' | 'Prospect' | 'Customer' | 'Partner';
export type CompanySize = 'Startup' | 'Small' | 'Medium' | 'Large' | 'Enterprise';

export interface ContactActivity {
  id: string;
  type: ActivityType;
  title: string;
  description?: string;
  date: Date;
  userId: string;
  userName: string;
}

export type ActivityType = 'Call' | 'Meeting' | 'Email' | 'Note' | 'Task';

export interface ContactFilter {
  search?: string;
  status?: ContactStatus[];
  companyId?: string;
  tags?: string[];
  dateRange?: {
    start: Date;
    end: Date;
  };
}