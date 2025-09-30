import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Task } from '../../../core/models/task.model';
import { selectSelectedTask, selectTasksLoading } from '../../../store/tasks/task.selectors';
import * as TaskActions from '../../../store/tasks/task.actions';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div *ngIf="loading$ | async" class="text-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            <p class="mt-2 text-gray-500">Loading task...</p>
          </div>

          <div *ngIf="!(loading$ | async) && (task$ | async) as task">
            <!-- Header -->
            <div class="bg-white shadow rounded-lg mb-6">
              <div class="px-4 py-5 sm:p-6">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <button
                        (click)="toggleTaskStatus(task)"
                        [class]="task.status === 'Completed' ? 'text-green-600' : 'text-gray-400'"
                        class="hover:text-green-600 transition-colors"
                      >
                        <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path *ngIf="task.status === 'Completed'" fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                          <path *ngIf="task.status !== 'Completed'" fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z" clip-rule="evenodd"></path>
                        </svg>
                      </button>
                    </div>
                    <div class="ml-4">
                      <h1 [class]="task.status === 'Completed' ? 'text-2xl font-bold text-gray-500 line-through' : 'text-2xl font-bold text-gray-900'">
                        {{ task.title }}
                      </h1>
                      <div class="flex items-center mt-1">
                        <span [class]="getStatusClass(task.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                          {{ task.status }}
                        </span>
                        <span [class]="getPriorityClass(task.priority)" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                          {{ task.priority }} Priority
                        </span>
                        <span *ngIf="isOverdue(task)" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Overdue
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex space-x-3">
                    <a [routerLink]="['/tasks', task.id, 'edit']" 
                       class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                      Edit
                    </a>
                    <button
                      (click)="deleteTask(task.id)"
                      class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
                    >
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <!-- Task Information -->
              <div class="lg:col-span-2">
                <div class="bg-white shadow rounded-lg">
                  <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Task Details</h3>
                    
                    <div *ngIf="task.description" class="mb-6">
                      <h4 class="text-sm font-medium text-gray-500 mb-2">Description</h4>
                      <p class="text-sm text-gray-900">{{ task.description }}</p>
                    </div>

                    <dl class="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Assigned To</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.assignedToName }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Created By</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.createdByName }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Due Date</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.dueDate | date:'full' }}</dd>
                      </div>
                      
                      <div *ngIf="task.completedAt">
                        <dt class="text-sm font-medium text-gray-500">Completed Date</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.completedAt | date:'full' }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Created</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.createdAt | date:'medium' }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Last Updated</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ task.updatedAt | date:'medium' }}</dd>
                      </div>
                    </dl>

                    <div *ngIf="task.tags.length > 0" class="mt-6">
                      <h4 class="text-sm font-medium text-gray-500 mb-2">Tags</h4>
                      <div class="flex flex-wrap gap-2">
                        <span *ngFor="let tag of task.tags" 
                              class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {{ tag }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Related Items -->
              <div class="lg:col-span-1">
                <div class="bg-white shadow rounded-lg">
                  <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Related Items</h3>
                    
                    <div *ngIf="task.linkedDealId" class="mb-4">
                      <h4 class="text-sm font-medium text-gray-500 mb-2">Linked Deal</h4>
                      <a [routerLink]="['/deals', task.linkedDealId]" 
                         class="text-indigo-600 hover:text-indigo-500 text-sm">
                        View Deal
                      </a>
                    </div>
                    
                    <div *ngIf="task.linkedContactId" class="mb-4">
                      <h4 class="text-sm font-medium text-gray-500 mb-2">Linked Contact</h4>
                      <a [routerLink]="['/contacts', task.linkedContactId]" 
                         class="text-indigo-600 hover:text-indigo-500 text-sm">
                        View Contact
                      </a>
                    </div>

                    <div *ngIf="!task.linkedDealId && !task.linkedContactId" class="text-sm text-gray-500">
                      No related items
                    </div>
                  </div>
                </div>

                <!-- Quick Actions -->
                <div class="bg-white shadow rounded-lg mt-6">
                  <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Quick Actions</h3>
                    
                    <div class="space-y-3">
                      <button
                        *ngIf="task.status !== 'Completed'"
                        (click)="completeTask(task.id)"
                        class="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
                      >
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Mark Complete
                      </button>
                      
                      <button
                        *ngIf="task.status === 'Completed'"
                        (click)="reopenTask(task.id)"
                        class="w-full inline-flex justify-center items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                      >
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                        </svg>
                        Reopen Task
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TaskDetailComponent implements OnInit {
  task$: Observable<Task | null>;
  loading$: Observable<boolean>;
  taskId: string | null = null;

  constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute
  ) {
    this.task$ = this.store.select(selectSelectedTask);
    this.loading$ = this.store.select(selectTasksLoading);
  }

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.store.dispatch(TaskActions.loadTask({ id: this.taskId }));
    }
  }

  toggleTaskStatus(task: Task): void {
    if (task.status === 'Completed') {
      this.reopenTask(task.id);
    } else {
      this.completeTask(task.id);
    }
  }

  completeTask(id: string): void {
    this.store.dispatch(TaskActions.completeTask({ id }));
  }

  reopenTask(id: string): void {
    this.store.dispatch(TaskActions.updateTask({
      id,
      task: { status: 'Todo' }
    }));
  }

  deleteTask(id: string): void {
    if (confirm('Are you sure you want to delete this task?')) {
      this.store.dispatch(TaskActions.deleteTask({ id }));
    }
  }

  getStatusClass(status: string): string {
    const classes = {
      'Todo': 'bg-gray-100 text-gray-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800';
  }

  getPriorityClass(priority: string): string {
    const classes = {
      'Low': 'bg-gray-100 text-gray-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Urgent': 'bg-red-100 text-red-800'
    };
    return classes[priority as keyof typeof classes] || 'bg-gray-100 text-gray-800';
  }

  isOverdue(task: Task): boolean {
    if (task.status === 'Completed') return false;
    return new Date(task.dueDate) < new Date();
  }
}