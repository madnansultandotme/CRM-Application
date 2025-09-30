import { createAction, props } from '@ngrx/store';
import { Task, TaskFilter } from '../../core/models/task.model';

// Load tasks
export const loadTasks = createAction(
  '[Task] Load Tasks',
  props<{ filter?: TaskFilter; page?: number; limit?: number }>()
);

export const loadTasksSuccess = createAction(
  '[Task] Load Tasks Success',
  props<{ tasks: Task[]; total: number }>()
);

export const loadTasksFailure = createAction(
  '[Task] Load Tasks Failure',
  props<{ error: string }>()
);

// Load single task
export const loadTask = createAction(
  '[Task] Load Task',
  props<{ id: string }>()
);

export const loadTaskSuccess = createAction(
  '[Task] Load Task Success',
  props<{ task: Task }>()
);

export const loadTaskFailure = createAction(
  '[Task] Load Task Failure',
  props<{ error: string }>()
);

// Create task
export const createTask = createAction(
  '[Task] Create Task',
  props<{ task: Partial<Task> }>()
);

export const createTaskSuccess = createAction(
  '[Task] Create Task Success',
  props<{ task: Task }>()
);

export const createTaskFailure = createAction(
  '[Task] Create Task Failure',
  props<{ error: string }>()
);

// Update task
export const updateTask = createAction(
  '[Task] Update Task',
  props<{ id: string; task: Partial<Task> }>()
);

export const updateTaskSuccess = createAction(
  '[Task] Update Task Success',
  props<{ task: Task }>()
);

export const updateTaskFailure = createAction(
  '[Task] Update Task Failure',
  props<{ error: string }>()
);

// Complete task
export const completeTask = createAction(
  '[Task] Complete Task',
  props<{ id: string }>()
);

export const completeTaskSuccess = createAction(
  '[Task] Complete Task Success',
  props<{ task: Task }>()
);

export const completeTaskFailure = createAction(
  '[Task] Complete Task Failure',
  props<{ error: string }>()
);

// Delete task
export const deleteTask = createAction(
  '[Task] Delete Task',
  props<{ id: string }>()
);

export const deleteTaskSuccess = createAction(
  '[Task] Delete Task Success',
  props<{ id: string }>()
);

export const deleteTaskFailure = createAction(
  '[Task] Delete Task Failure',
  props<{ error: string }>()
);