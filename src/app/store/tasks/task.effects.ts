import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';
import { TaskService } from '../../core/services/task.service';
import * as TaskActions from './task.actions';

@Injectable()
export class TaskEffects {
  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.loadTasks),
      exhaustMap(({ filter, page, limit }) =>
        this.taskService.getTasks(filter, page, limit).pipe(
          map(response => TaskActions.loadTasksSuccess({
            tasks: response.tasks,
            total: response.total
          })),
          catchError(error => of(TaskActions.loadTasksFailure({
            error: error.error?.message || 'Failed to load tasks'
          })))
        )
      )
    )
  );

  loadTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.loadTask),
      exhaustMap(({ id }) =>
        this.taskService.getTask(id).pipe(
          map(task => TaskActions.loadTaskSuccess({ task })),
          catchError(error => of(TaskActions.loadTaskFailure({
            error: error.error?.message || 'Failed to load task'
          })))
        )
      )
    )
  );

  createTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.createTask),
      exhaustMap(({ task }) =>
        this.taskService.createTask(task).pipe(
          map(createdTask => TaskActions.createTaskSuccess({ task: createdTask })),
          catchError(error => of(TaskActions.createTaskFailure({
            error: error.error?.message || 'Failed to create task'
          })))
        )
      )
    )
  );

  updateTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.updateTask),
      exhaustMap(({ id, task }) =>
        this.taskService.updateTask(id, task).pipe(
          map(updatedTask => TaskActions.updateTaskSuccess({ task: updatedTask })),
          catchError(error => of(TaskActions.updateTaskFailure({
            error: error.error?.message || 'Failed to update task'
          })))
        )
      )
    )
  );

  completeTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.completeTask),
      exhaustMap(({ id }) =>
        this.taskService.completeTask(id).pipe(
          map(task => TaskActions.completeTaskSuccess({ task })),
          catchError(error => of(TaskActions.completeTaskFailure({
            error: error.error?.message || 'Failed to complete task'
          })))
        )
      )
    )
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.deleteTask),
      exhaustMap(({ id }) =>
        this.taskService.deleteTask(id).pipe(
          map(() => TaskActions.deleteTaskSuccess({ id })),
          catchError(error => of(TaskActions.deleteTaskFailure({
            error: error.error?.message || 'Failed to delete task'
          })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private taskService: TaskService
  ) {}
}