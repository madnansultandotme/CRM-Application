import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Contact, ContactStatus } from '../../../core/models/contact.model';
import { selectAllContacts, selectContactsLoading } from '../../../store/contacts/contact.selectors';
import * as ContactActions from '../../../store/contacts/contact.actions';

@Component({
  selector: 'app-contact-list',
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
              <h1 class="text-3xl font-bold text-gray-900">Contacts</h1>
              <p class="mt-2 text-gray-600">Manage your customer relationships</p>
            </div>
            <div class="flex space-x-3">
              <button class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Import
              </button>
              <button class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                </svg>
                Export
              </button>
              <a routerLink="/contacts/new" 
                 class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                Add Contact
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
                    placeholder="Search contacts..."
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
                    <option value="Lead">Lead</option>
                    <option value="Prospect">Prospect</option>
                    <option value="Customer">Customer</option>
                    <option value="Partner">Partner</option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <select
                    formControlName="companyId"
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">All Companies</option>
                    <!-- Companies will be loaded dynamically -->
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

          <!-- Contact List -->
          <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div *ngIf="loading$ | async" class="p-6 text-center">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p class="mt-2 text-gray-500">Loading contacts...</p>
            </div>

            <ul *ngIf="!(loading$ | async)" class="divide-y divide-gray-200">
              <li *ngFor="let contact of contacts$ | async" class="hover:bg-gray-50">
                <a [routerLink]="['/contacts', contact.id]" class="block px-4 py-4 sm:px-6">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <div class="flex-shrink-0">
                        <div class="h-10 w-10 rounded-full bg-indigo-500 flex items-center justify-center">
                          <span class="text-sm font-medium text-white">
                            {{ contact.name.charAt(0).toUpperCase() }}
                          </span>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="flex items-center">
                          <p class="text-sm font-medium text-gray-900">{{ contact.name }}</p>
                          <span [class]="getStatusClass(contact.status)" class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                            {{ contact.status }}
                          </span>
                        </div>
                        <div class="flex items-center text-sm text-gray-500">
                          <p>{{ contact.email }}</p>
                          <span *ngIf="contact.phone" class="mx-2">•</span>
                          <p *ngIf="contact.phone">{{ contact.phone }}</p>
                          <span *ngIf="contact.company" class="mx-2">•</span>
                          <p *ngIf="contact.company">{{ contact.company.name }}</p>
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div *ngIf="contact.tags.length > 0" class="flex flex-wrap gap-1">
                        <span *ngFor="let tag of contact.tags.slice(0, 2)" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {{ tag }}
                        </span>
                        <span *ngIf="contact.tags.length > 2" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{{ contact.tags.length - 2 }}
                        </span>
                      </div>
                      <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </div>
                </a>
              </li>
            </ul>

            <div *ngIf="!(loading$ | async) && (contacts$ | async)?.length === 0" class="p-6 text-center">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No contacts</h3>
              <p class="mt-1 text-sm text-gray-500">Get started by creating a new contact.</p>
              <div class="mt-6">
                <a routerLink="/contacts/new" 
                   class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Add Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ContactListComponent implements OnInit {
  contacts$: Observable<Contact[]>;
  loading$: Observable<boolean>;
  filterForm: FormGroup;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder
  ) {
    this.contacts$ = this.store.select(selectAllContacts);
    this.loading$ = this.store.select(selectContactsLoading);
    
    this.filterForm = this.fb.group({
      search: [''],
      status: [''],
      companyId: ['']
    });
  }

  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.store.dispatch(ContactActions.loadContacts({}));
  }

  applyFilters(): void {
    const filters = this.filterForm.value;
    const filter = {
      search: filters.search || undefined,
      status: filters.status ? [filters.status] : undefined,
      companyId: filters.companyId || undefined
    };
    
    this.store.dispatch(ContactActions.loadContacts({ filter }));
  }

  getStatusClass(status: ContactStatus): string {
    const classes = {
      'Lead': 'bg-yellow-100 text-yellow-800',
      'Prospect': 'bg-blue-100 text-blue-800',
      'Customer': 'bg-green-100 text-green-800',
      'Partner': 'bg-purple-100 text-purple-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }
}