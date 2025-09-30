import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Task, TaskPriority, TaskStatus } from '../../../core/models/task.model';
import { Contact } from '../../../core/models/contact.model';
import { Deal } from '../../../core/models/deal.model';
import { selectSelectedTask } from '../../../store/tasks/task.selectors';
import { selectAllContacts } from '../../../store/contacts/contact.selectors';
import { selectAllDeals } from '../../../store/deals/deal.selectors';
import * as TaskActions from '../../../store/tasks/task.actions';
import * as ContactActions from '../../../store/contacts/contact.actions';
import * as DealActions from '../../../store/deals/deal.actions';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <!-- Header -->
          <div class="mb-6">
            <nav class="flex" aria-label="Breadcrumb">
              <ol class="flex items-center space-x-4">
                <li>
                  <a routerLink="/tasks" class="text-gray-400 hover:text-gray-500">
                    <svg class="flex-shrink-0 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                    </svg>
                    <span class="sr-only">Tasks</span>
                  </a>
                </li>
                <li>
                  <div class="flex items-center">
                    <svg class="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="ml-4 text-sm font-medium text-gray-500">
                      {{ isEditMode ? 'Edit Task' : 'New Task' }}
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
            <h1 class="mt-2 text-3xl font-bold text-gray-900">
              {{ isEditMode ? 'Edit Task' : 'Create New Task' }}
            </h1>
          </div>

          <!-- Form -->
          <div class="bg-white shadow rounded-lg">
            <form [formGroup]="taskForm" (ngSubmit)="onSubmit()">
              <div class="px-4 py-5 sm:p-6">
                <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <!-- Title -->
                  <div class="sm:col-span-2">
                    <label for="title" class="block text-sm font-medium text-gray-700">
                      Task Title *
                    </label>
                    <div class="mt-1">
                      <input
                        type="text"
                        id="title"
                        formControlName="title"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="taskForm.get('title')?.invalid && taskForm.get('title')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Title is required
                      </div>
                    </div>
                  </div>

                  <!-- Description -->
                  <div class="sm:col-span-2">
                    <label for="description" class="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <div class="mt-1">
                      <textarea
                        id="description"
                        rows="3"
                        formControlName="description"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      ></textarea>
                    </div>
                  </div>

                  <!-- Due Date -->
                  <div class="sm:col-span-1">
                    <label for="dueDate" class="block text-sm font-medium text-gray-700">
                      Due Date *
                    </label>
                    <div class="mt-1">
                      <input
                        type="datetime-local"
                        id="dueDate"
                        formControlName="dueDate"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="taskForm.get('dueDate')?.invalid && taskForm.get('dueDate')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Due date is required
                      </div>
                    </div>
                  </div>

                  <!-- Priority -->
                  <div class="sm:col-span-1">
                    <label for="priority" class="block text-sm font-medium text-gray-700">
                      Priority *
                    </label>
                    <div class="mt-1">
                      <select
                        id="priority"
                        formControlName="priority"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Urgent">Urgent</option>
                      </select>
                    </div>
                  </div>

                  <!-- Status -->
                  <div class="sm:col-span-1" *ngIf="isEditMode">
                    <label for="status" class="block text-sm font-medium text-gray-700">
                      Status
                    </label>
                    <div class="mt-1">
                      <select
                        id="status"
                        formControlName="status"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="Todo">To Do</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  <!-- Assigned To -->
                  <div class="sm:col-span-1">
                    <label for="assignedToId" class="block text-sm font-medium text-gray-700">
                      Assigned To
                    </label>
                    <div class="mt-1">
                      <select
                        id="assignedToId"
                        formControlName="assignedToId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select assignee</option>
                        <!-- Users will be loaded dynamically -->
                      </select>
                    </div>
                  </div>

                  <!-- Linked Deal -->
                  <div class="sm:col-span-1">
                    <label for="linkedDealId" class="block text-sm font-medium text-gray-700">
                      Linked Deal
                    </label>
                    <div class="mt-1">
                      <select
                        id="linkedDealId"
                        formControlName="linkedDealId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a deal</option>
                        <option *ngFor="let deal of deals$ | async" [value]="deal.id">
                          {{ deal.title }} ({{ deal.value | currency }})
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Linked Contact -->
                  <div class="sm:col-span-1">
                    <label for="linkedContactId" class="block text-sm font-medium text-gray-700">
                      Linked Contact
                    </label>
                    <div class="mt-1">
                      <select
                        id="linkedContactId"
                        formControlName="linkedContactId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a contact</option>
                        <option *ngFor="let contact of contacts$| async" [value]="contact.id">
                          {{ contact.name }} ({{ contact.email }})
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Tags -->
                  <div class="sm:col-span-2">
                    <label for="tags" class="block text-sm font-medium text-gray-700">
                      Tags
                    </label>
                    <div class="mt-1">
                      <input
                        type="text"
                        id="tags"
                        formControlName="tagsInput"
                        placeholder="Enter tags separated by commas"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <p class="mt-1 text-sm text-gray-500">Separate multiple tags with commas</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="px-4 py-3 bg-gray-50 text-right sm:px-6 rounded-b-lg">
                <div class="flex justify-end space-x-3">
                  <button
                    type="button"
                    (click)="cancel()"
                    class="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    [disabled]="taskForm.invalid"
                    class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {{ isEditMode ? 'Update Task' : 'Create Task' }}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class TaskFormComponent implements OnInit {
  taskForm!: FormGroup;
  isEditMode = false;
  taskId: string | null = null;
  selectedTask$: Observable<Task | null>;
  contacts$: Observable<Contact[]>;
  deals$: Observable<Deal[]>;

  constructor(
    private fb: FormBuilder,
    private store: Store<AppState>,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.selectedTask$ = this.store.select(selectSelectedTask);
    this.contacts$ = this.store.select(selectAllContacts);
    this.deals$ = this.store.select(selectAllDeals);
  }

  ngOnInit(): void {
    this.taskId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.taskId && this.route.snapshot.url.some(segment => segment.path === 'edit');

    this.initializeForm();
    this.loadData();

    if (this.isEditMode && this.taskId) {
      this.store.dispatch(TaskActions.loadTask({ id: this.taskId }));
      this.selectedTask$.subscribe(task => {
        if (task) {
          this.populateForm(task);
        }
      });
    }
  }

  initializeForm(): void {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required]],
      description: [''],
      dueDate: ['', [Validators.required]],
      priority: ['Medium', [Validators.required]],
      status: ['Todo'],
      assignedToId: [''],
      linkedDealId: [''],
      linkedContactId: [''],
      tagsInput: ['']
    });
  }

  populateForm(task: Task): void {
    this.taskForm.patchValue({
      title: task.title,
      description: task.description || '',
      dueDate: new Date(task.dueDate).toISOString().slice(0, 16),
      priority: task.priority,
      status: task.status,
      assignedToId: task.assignedToId,
      linkedDealId: task.linkedDealId || '',
      linkedContactId: task.linkedContactId || '',
      tagsInput: task.tags.join(', ')
    });
  }

  loadData(): void {
    this.store.dispatch(ContactActions.loadContacts({}));
    this.store.dispatch(DealActions.loadDeals({}));
  }

  onSubmit(): void {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;
      const taskData = {
        ...formValue,
        tags: formValue.tagsInput ? formValue.tagsInput.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag) : [],
        dueDate: new Date(formValue.dueDate),
        linkedDealId: formValue.linkedDealId || undefined,
        linkedContactId: formValue.linkedContactId || undefined,
        assignedToId: formValue.assignedToId || undefined
      };

      delete taskData.tagsInput;

      if (this.isEditMode && this.taskId) {
        this.store.dispatch(TaskActions.updateTask({
          id: this.taskId,
          task: taskData
        }));
      } else {
        this.store.dispatch(TaskActions.createTask({ task: taskData }));
      }

      this.router.navigate(['/tasks']);
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}