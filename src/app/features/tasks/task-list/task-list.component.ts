import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Task, TaskStatus, TaskPriority } from '../../../core/models/task.model';
import { selectAllTasks, selectTasksLoading } from '../../../store/tasks/task.selectors';
import * as TaskActions from '../../../store/tasks/task.actions';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <!-- Header -->
          <div class="flex justify-between items-center mb-6">
            <div>
              <h1 class="text-3xl font-bold text-gray-900">Tasks</h1>
              <p class="mt-2 text-gray-600">Manage your tasks and to-dos</p>
            </div>
            <div class="flex space-x-3">
              <a routerLink="/tasks/new" 
                 class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                New Task
              </a>
            </div>
          </div>

          <!-- Filters -->
          <div class="bg-white shadow rounded-lg mb-6">
            <div class="px-4 py-5 sm:p-6">
              <form [formGroup]="filterForm" class="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Search</label>
                  <input
                    type="text"
                    formControlName="search"
                    placeholder="Search tasks..."
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    formControlName="status"
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">All Statuses</option>
                    <option value="Todo">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    formControlName="priority"
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">All Priorities</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>
                
                <div class="flex items-end">
                  <button
                    type="button"
                    (click)="applyFilters()"
                    class="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Apply Filters
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Task List -->
          <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div *ngIf="loading$ | async" class="p-6 text-center">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p class="mt-2 text-gray-500">Loading tasks...</p>
            </div>

            <ul *ngIf="!(loading$ | async)" class="divide-y divide-gray-200">
              <li *ngFor="let task of tasks$ | async" class="hover:bg-gray-50">
                <div class="px-4 py-4 sm:px-6">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <div class="flex-shrink-0">
                        <button
                          (click)="toggleTaskStatus(task)"
                          [class]="task.status === 'Completed' ? 'text-green-600' : 'text-gray-400'"
                          class="hover:text-green-600 transition-colors"
                        >
                          <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path *ngIf="task.status === 'Completed'" fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                            <path *ngIf="task.status !== 'Completed'" fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm0-2a6 6 0 100-12 6 6 0 000 12z" clip-rule="evenodd"></path>
                          </svg>
                        </button>
                      </div>
                      <div class="ml-4">
                        <div class="flex items-center">
                          <p [class]="task.status === 'Completed' ? 'text-sm font-medium text-gray-500 line-through' : 'text-sm font-medium text-gray-900'">
                            {{ task.title }}
                          </p>
                          <span [class]="getStatusClass(task.status)" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                            {{ task.status }}
                          </span>
                          <span [class]="getPriorityClass(task.priority)" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                            {{ task.priority }}
                          </span>
                        </div>
                        <div class="flex items-center text-sm text-gray-500">
                          <p>Assigned to {{ task.assignedToName }}</p>
                          <span class="mx-2">•</span>
                          <p>Due {{ task.dueDate | date:'shortDate' }}</p>
                          <span *ngIf="isOverdue(task)" class="ml-2 text-red-600 font-medium">
                            (Overdue)
                          </span>
                        </div>
                        <p *ngIf="task.description" class="mt-1 text-sm text-gray-500">
                          {{ task.description }}
                        </p>
                      </div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div *ngIf="task.tags.length > 0" class="flex flex-wrap gap-1">
                        <span *ngFor="let tag of task.tags.slice(0, 2)" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {{ tag }}
                        </span>
                        <span *ngIf="task.tags.length > 2" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{{ task.tags.length - 2 }}
                        </span>
                      </div>
                      <div class="flex space-x-2">
                        <a [routerLink]="['/tasks', task.id]" 
                           class="text-indigo-600 hover:text-indigo-500 text-sm">
                          View
                        </a>
                        <a [routerLink]="['/tasks', task.id, 'edit']" 
                           class="text-gray-600 hover:text-gray-500 text-sm">
                          Edit
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            <div *ngIf="!(loading$ | async) && (tasks$ | async)?.length === 0" class="p-6 text-center">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No tasks</h3>
              <p class="mt-1 text-sm text-gray-500">Get started by creating a new task.</p>
              <div class="mt-6">
                <a routerLink="/tasks/new" 
                   class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  New Task
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TaskListComponent implements OnInit {
  tasks$: Observable<Task[]>;
  loading$: Observable<boolean>;
  filterForm: FormGroup;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder
  ) {
    this.tasks$ = this.store.select(selectAllTasks);
    this.loading$ = this.store.select(selectTasksLoading);
    
    this.filterForm = this.fb.group({
      search: [''],
      status: [''],
      priority: ['']
    });
  }

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.store.dispatch(TaskActions.loadTasks({}));
  }

  applyFilters(): void {
    const filters = this.filterForm.value;
    const filter = {
      search: filters.search || undefined,
      status: filters.status ? [filters.status] : undefined,
      priority: filters.priority ? [filters.priority] : undefined
    };
    
    this.store.dispatch(TaskActions.loadTasks({ filter }));
  }

  toggleTaskStatus(task: Task): void {
    if (task.status === 'Completed') {
      this.store.dispatch(TaskActions.updateTask({
        id: task.id,
        task: { status: 'Todo' }
      }));
    } else {
      this.store.dispatch(TaskActions.completeTask({ id: task.id }));
    }
  }

  getStatusClass(status: TaskStatus): string {
    const classes = {
      'Todo': 'bg-gray-100 text-gray-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getPriorityClass(priority: TaskPriority): string {
    const classes = {
      'Low': 'bg-gray-100 text-gray-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'High': 'bg-orange-100 text-orange-800',
      'Urgent': 'bg-red-100 text-red-800'
    };
    return classes[priority] || 'bg-gray-100 text-gray-800';
  }

  isOverdue(task: Task): boolean {
    if (task.status === 'Completed') return false;
    return new Date(task.dueDate) < new Date();
  }
}