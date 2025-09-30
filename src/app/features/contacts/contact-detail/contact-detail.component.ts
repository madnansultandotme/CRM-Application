import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Contact, ContactActivity } from '../../../core/models/contact.model';
import { selectSelectedContact, selectContactsLoading } from '../../../store/contacts/contact.selectors';
import * as ContactActions from '../../../store/contacts/contact.actions';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div *ngIf="loading$ | async" class="text-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            <p class="mt-2 text-gray-500">Loading contact...</p>
          </div>

          <div *ngIf="!(loading$ | async) && (contact$ | async) as contact">
            <!-- Header -->
            <div class="bg-white shadow rounded-lg mb-6">
              <div class="px-4 py-5 sm:p-6">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <div class="h-16 w-16 rounded-full bg-indigo-500 flex items-center justify-center">
                        <span class="text-xl font-medium text-white">
                          {{ contact.name.charAt(0).toUpperCase() }}
                        </span>
                      </div>
                    </div>
                    <div class="ml-6">
                      <h1 class="text-2xl font-bold text-gray-900">{{ contact.name }}</h1>
                      <div class="flex items-center mt-1">
                        <span [class]="getStatusClass(contact.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                          {{ contact.status }}
                        </span>
                        <span *ngIf="contact.company" class="ml-2 text-sm text-gray-500">
                          at {{ contact.company.name }}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex space-x-3">
                    <a [routerLink]="['/contacts', contact.id, 'edit']" 
                       class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                      Edit
                    </a>
                    <button
                      (click)="deleteContact(contact.id)"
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
              <!-- Contact Information -->
              <div class="lg:col-span-1">
                <div class="bg-white shadow rounded-lg">
                  <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Contact Information</h3>
                    
                    <dl class="space-y-4">
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Email</dt>
                        <dd class="mt-1 text-sm text-gray-900">
                          <a [href]="'mailto:' + contact.email" class="text-indigo-600 hover:text-indigo-500">
                            {{ contact.email }}
                          </a>
                        </dd>
                      </div>
                      
                      <div *ngIf="contact.phone">
                        <dt class="text-sm font-medium text-gray-500">Phone</dt>
                        <dd class="mt-1 text-sm text-gray-900">
                          <a [href]="'tel:' + contact.phone" class="text-indigo-600 hover:text-indigo-500">
                            {{ contact.phone }}
                          </a>
                        </dd>
                      </div>
                      
                      <div *ngIf="contact.company">
                        <dt class="text-sm font-medium text-gray-500">Company</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ contact.company.name }}</dd>
                      </div>
                      
                      <div *ngIf="contact.tags.length > 0">
                        <dt class="text-sm font-medium text-gray-500">Tags</dt>
                        <dd class="mt-1">
                          <div class="flex flex-wrap gap-2">
                            <span *ngFor="let tag of contact.tags" 
                                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              {{ tag }}
                            </span>
                          </div>
                        </dd>
                      </div>
                      
                      <div *ngIf="contact.notes">
                        <dt class="text-sm font-medium text-gray-500">Notes</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ contact.notes }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Created</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ contact.createdAt | date:'medium' }}</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              <!-- Activity Timeline -->
              <div class="lg:col-span-2">
                <div class="bg-white shadow rounded-lg">
                  <div class="px-4 py-5 sm:p-6">
                    <div class="flex items-center justify-between mb-4">
                      <h3 class="text-lg leading-6 font-medium text-gray-900">Activity Timeline</h3>
                      <button class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200">
                        <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                        </svg>
                        Add Activity
                      </button>
                    </div>
                    
                    <div *ngIf="contact.activities.length === 0" class="text-center py-6">
                      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                      </svg>
                      <h3 class="mt-2 text-sm font-medium text-gray-900">No activities</h3>
                      <p class="mt-1 text-sm text-gray-500">Get started by adding the first activity.</p>
                    </div>
                    
                    <div *ngIf="contact.activities.length > 0" class="flow-root">
                      <ul class="-mb-8">
                        <li *ngFor="let activity of contact.activities; let last = last">
                          <div class="relative pb-8">
                            <span *ngIf="!last" class="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"></span>
                            <div class="relative flex space-x-3">
                              <div>
                                <span [class]="getActivityIconClass(activity.type)" class="h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white">
                                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                                  </svg>
                                </span>
                              </div>
                              <div class="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                <div>
                                  <p class="text-sm text-gray-500">
                                    <span class="font-medium text-gray-900">{{ activity.userName }}</span>
                                    {{ getActivityText(activity.type) }}
                                    <span class="font-medium text-gray-900">{{ activity.title }}</span>
                                  </p>
                                  <p *ngIf="activity.description" class="mt-1 text-sm text-gray-500">
                                    {{ activity.description }}
                                  </p>
                                </div>
                                <div class="text-right text-sm whitespace-nowrap text-gray-500">
                                  {{ activity.date | date:'short' }}
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      </ul>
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
export class ContactDetailComponent implements OnInit {
  contact$: Observable<Contact | null>;
  loading$: Observable<boolean>;
  contactId: string | null = null;

  constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute
  ) {
    this.contact$ = this.store.select(selectSelectedContact);
    this.loading$ = this.store.select(selectContactsLoading);
  }

  ngOnInit(): void {
    this.contactId = this.route.snapshot.paramMap.get('id');
    if (this.contactId) {
      this.store.dispatch(ContactActions.loadContact({ id: this.contactId }));
    }
  }

  deleteContact(id: string): void {
    if (confirm('Are you sure you want to delete this contact?')) {
      this.store.dispatch(ContactActions.deleteContact({ id }));
    }
  }

  getStatusClass(status: string): string {
    const classes = {
      'Lead': 'bg-yellow-100 text-yellow-800',
      'Prospect': 'bg-blue-100 text-blue-800',
      'Customer': 'bg-green-100 text-green-800',
      'Partner': 'bg-purple-100 text-purple-800'
    };
    return classes[status as keyof typeof classes] || 'bg-gray-100 text-gray-800';
  }

  getActivityIconClass(type: string): string {
    const classes = {
      'Call': 'bg-blue-500',
      'Meeting': 'bg-green-500',
      'Email': 'bg-purple-500',
      'Note': 'bg-gray-500',
      'Task': 'bg-yellow-500'
    };
    return classes[type as keyof typeof classes] || 'bg-gray-500';
  }

  getActivityText(type: string): string {
    const texts = {
      'Call': 'made a call:',
      'Meeting': 'had a meeting:',
      'Email': 'sent an email:',
      'Note': 'added a note:',
      'Task': 'created a task:'
    };
    return texts[type as keyof typeof texts] || 'performed an activity:';
  }
}