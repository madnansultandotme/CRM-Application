import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Deal, Pipeline } from '../../../core/models/deal.model';
import { selectAllDeals, selectAllPipelines, selectDealsLoading } from '../../../store/deals/deal.selectors';
import * as DealActions from '../../../store/deals/deal.actions';

@Component({
  selector: 'app-deal-list',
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
              <h1 class="text-3xl font-bold text-gray-900">Deals</h1>
              <p class="mt-2 text-gray-600">Manage your sales opportunities</p>
            </div>
            <div class="flex space-x-3">
              <a routerLink="/deals" 
                 class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z"></path>
                </svg>
                Kanban View
              </a>
              <a routerLink="/deals/new" 
                 class="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                </svg>
                New Deal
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
                    placeholder="Search deals..."
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  />
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Pipeline</label>
                  <select
                    formControlName="pipelineId"
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">All Pipelines</option>
                    <option *ngFor="let pipeline of pipelines$ | async" [value]="pipeline.id">
                      {{ pipeline.name }}
                    </option>
                  </select>
                </div>
                
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">Owner</label>
                  <select
                    formControlName="ownerId"
                    class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="">All Owners</option>
                    <!-- Owners will be loaded dynamically -->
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

          <!-- Deal List -->
          <div class="bg-white shadow overflow-hidden sm:rounded-md">
            <div *ngIf="loading$ | async" class="p-6 text-center">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
              <p class="mt-2 text-gray-500">Loading deals...</p>
            </div>

            <ul *ngIf="!(loading$ | async)" class="divide-y divide-gray-200">
              <li *ngFor="let deal of deals$ | async" class="hover:bg-gray-50">
                <a [routerLink]="['/deals', deal.id]" class="block px-4 py-4 sm:px-6">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center">
                      <div class="flex-shrink-0">
                        <div class="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"></path>
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd"></path>
                          </svg>
                        </div>
                      </div>
                      <div class="ml-4">
                        <div class="flex items-center">
                          <p class="text-sm font-medium text-gray-900">{{ deal.title }}</p>
                          <span class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {{ deal.stage.name }}
                          </span>
                        </div>
                        <div class="flex items-center text-sm text-gray-500">
                          <p class="font-semibold text-green-600">{{ deal.value | currency }}</p>
                          <span class="mx-2">•</span>
                          <p>{{ deal.ownerName }}</p>
                          <span *ngIf="deal.contact" class="mx-2">•</span>
                          <p *ngIf="deal.contact">{{ deal.contact.name }}</p>
                          <span class="mx-2">•</span>
                          <p>{{ deal.expectedCloseDate | date:'shortDate' }}</p>
                        </div>
                      </div>
                    </div>
                    <div class="flex items-center space-x-2">
                      <div class="text-right">
                        <div class="text-sm text-gray-900">{{ deal.probability }}%</div>
                        <div class="text-xs text-gray-500">probability</div>
                      </div>
                      <div *ngIf="deal.tags.length > 0" class="flex flex-wrap gap-1">
                        <span *ngFor="let tag of deal.tags.slice(0, 2)" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {{ tag }}
                        </span>
                        <span *ngIf="deal.tags.length > 2" 
                              class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          +{{ deal.tags.length - 2 }}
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

            <div *ngIf="!(loading$ | async) && (deals$ | async)?.length === 0" class="p-6 text-center">
              <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h2a2 2 0 002 2v2a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 00-2 2h-2a2 2 0 00-2 2v6a2 2 0 01-2 2H9z"></path>
              </svg>
              <h3 class="mt-2 text-sm font-medium text-gray-900">No deals</h3>
              <p class="mt-1 text-sm text-gray-500">Get started by creating a new deal.</p>
              <div class="mt-6">
                <a routerLink="/deals/new" 
                   class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  New Deal
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DealListComponent implements OnInit {
  deals$: Observable<Deal[]>;
  pipelines$: Observable<Pipeline[]>;
  loading$: Observable<boolean>;
  filterForm: FormGroup;

  constructor(
    private store: Store<AppState>,
    private fb: FormBuilder
  ) {
    this.deals$ = this.store.select(selectAllDeals);
    this.pipelines$ = this.store.select(selectAllPipelines);
    this.loading$ = this.store.select(selectDealsLoading);
    
    this.filterForm = this.fb.group({
      search: [''],
      pipelineId: [''],
      ownerId: ['']
    });
  }

  ngOnInit(): void {
    this.loadDeals();
    this.store.dispatch(DealActions.loadPipelines());
  }

  loadDeals(): void {
    this.store.dispatch(DealActions.loadDeals({}));
  }

  applyFilters(): void {
    const filters = this.filterForm.value;
    const filter = {
      search: filters.search || undefined,
      pipelineId: filters.pipelineId || undefined,
      ownerId: filters.ownerId || undefined
    };
    
    this.store.dispatch(DealActions.loadDeals({ filter }));
  }
}