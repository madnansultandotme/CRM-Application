import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskState, taskAdapter } from './task.reducer';

export const selectTaskState = createFeatureSelector<TaskState>('tasks');

export const {
  selectIds: selectTaskIds,
  selectEntities: selectTaskEntities,
  selectAll: selectAllTasks,
  selectTotal: selectTasksTotal
} = taskAdapter.getSelectors(selectTaskState);

export const selectTasksLoading = createSelector(
  selectTaskState,
  (state) => state.loading
);

export const selectTasksError = createSelector(
  selectTaskState,
  (state) => state.error
);

export const selectSelectedTaskId = createSelector(
  selectTaskState,
  (state) => state.selectedTaskId
);

export const selectSelectedTask = createSelector(
  selectTaskEntities,
  selectSelectedTaskId,
  (entities, selectedId) => selectedId ? entities[selectedId] : null
);

// Filtered selectors
export const selectTasksByStatus = createSelector(
  selectAllTasks,
  (tasks) => {
    return tasks.reduce((acc, task) => {
      if (!acc[task.status]) {
        acc[task.status] = [];
      }
      acc[task.status].push(task);
      return acc;
    }, {} as { [status: string]: any[] });
  }
);

export const selectTasksByPriority = createSelector(
  selectAllTasks,
  (tasks) => {
    return tasks.reduce((acc, task) => {
      if (!acc[task.priority]) {
        acc[task.priority] = [];
      }
      acc[task.priority].push(task);
      return acc;
    }, {} as { [priority: string]: any[] });
  }
);

export const selectOverdueTasks = createSelector(
  selectAllTasks,
  (tasks) => {
    const now = new Date();
    return tasks.filter(task => 
      task.status !== 'Completed' && 
      new Date(task.dueDate) < now
    );
  }
);