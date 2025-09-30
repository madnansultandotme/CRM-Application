import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { Task } from '../../core/models/task.model';
import * as TaskActions from './task.actions';

export const taskAdapter: EntityAdapter<Task> = createEntityAdapter<Task>();

export interface TaskState extends EntityState<Task> {
  selectedTaskId: string | null;
  loading: boolean;
  error: string | null;
  total: number;
}

export const initialState: TaskState = taskAdapter.getInitialState({
  selectedTaskId: null,
  loading: false,
  error: null,
  total: 0
});

export const taskReducer = createReducer(
  initialState,
  // Load tasks
  on(TaskActions.loadTasks, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(TaskActions.loadTasksSuccess, (state, { tasks, total }) =>
    taskAdapter.setAll(tasks, {
      ...state,
      loading: false,
      total
    })
  ),
  on(TaskActions.loadTasksFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  // Load single task
  on(TaskActions.loadTask, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(TaskActions.loadTaskSuccess, (state, { task }) =>
    taskAdapter.upsertOne(task, {
      ...state,
      selectedTaskId: task.id,
      loading: false
    })
  ),
  // Create task
  on(TaskActions.createTaskSuccess, (state, { task }) =>
    taskAdapter.addOne(task, state)
  ),
  // Update task
  on(TaskActions.updateTaskSuccess, TaskActions.completeTaskSuccess, (state, { task }) =>
    taskAdapter.updateOne(
      { id: task.id, changes: task },
      state
    )
  ),
  // Delete task
  on(TaskActions.deleteTaskSuccess, (state, { id }) =>
    taskAdapter.removeOne(id, state)
  )
);