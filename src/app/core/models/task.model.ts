export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  priority: TaskPriority;
  status: TaskStatus;
  assignedToId: string;
  assignedToName: string;
  createdById: string;
  createdByName: string;
  linkedDealId?: string;
  linkedContactId?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
}

export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'Todo' | 'In Progress' | 'Completed' | 'Cancelled';

export interface TaskFilter {
  search?: string;
  status?: TaskStatus[];
  priority?: TaskPriority[];
  assignedToId?: string;
  dueDate?: {
    start: Date;
    end: Date;
  };
  linkedDealId?: string;
  linkedContactId?: string;
}