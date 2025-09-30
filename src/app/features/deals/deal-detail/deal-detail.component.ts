import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Deal } from '../../../core/models/deal.model';
import { selectSelectedDeal, selectDealsLoading } from '../../../store/deals/deal.selectors';
import * as DealActions from '../../../store/deals/deal.actions';

@Component({
  selector: 'app-deal-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div *ngIf="loading$ | async" class="text-center py-12">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            <p class="mt-2 text-gray-500">Loading deal...</p>
          </div>

          <div *ngIf="!(loading$ | async) && (deal$ | async) as deal">
            <!-- Header -->
            <div class="bg-white shadow rounded-lg mb-6">
              <div class="px-4 py-5 sm:p-6">
                <div class="flex items-center justify-between">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <div class="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center">
                        <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"></path>
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clip-rule="evenodd"></path>
                        </svg>
                      </div>
                    </div>
                    <div class="ml-6">
                      <h1 class="text-2xl font-bold text-gray-900">{{ deal.title }}</h1>
                      <div class="flex items-center mt-1">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {{ deal.stage.name }}
                        </span>
                        <span class="ml-2 text-lg font-semibold text-green-600">
                          {{ deal.value | currency }}
                        </span>
                        <span class="ml-2 text-sm text-gray-500">
                          ({{ deal.probability }}% probability)
                        </span>
                      </div>
                    </div>
                  </div>
                  <div class="flex space-x-3">
                    <a [routerLink]="['/deals', deal.id, 'edit']" 
                       class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                      </svg>
                      Edit
                    </a>
                    <button
                      (click)="deleteDeal(deal.id)"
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
              <!-- Deal Information -->
              <div class="lg:col-span-1">
                <div class="bg-white shadow rounded-lg">
                  <div class="px-4 py-5 sm:p-6">
                    <h3 class="text-lg leading-6 font-medium text-gray-900 mb-4">Deal Information</h3>
                    
                    <dl class="space-y-4">
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Owner</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.ownerName }}</dd>
                      </div>
                      
                      <div *ngIf="deal.contact">
                        <dt class="text-sm font-medium text-gray-500">Contact</dt>
                        <dd class="mt-1 text-sm text-gray-900">
                          <a [routerLink]="['/contacts', deal.contact.id]" class="text-indigo-600 hover:text-indigo-500">
                            {{ deal.contact.name }}
                          </a>
                        </dd>
                      </div>
                      
                      <div *ngIf="deal.company">
                        <dt class="text-sm font-medium text-gray-500">Company</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.company.name }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Expected Close Date</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.expectedCloseDate | date:'fullDate' }}</dd>
                      </div>
                      
                      <div *ngIf="deal.actualCloseDate">
                        <dt class="text-sm font-medium text-gray-500">Actual Close Date</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.actualCloseDate | date:'fullDate' }}</dd>
                      </div>
                      
                      <div *ngIf="deal.tags.length > 0">
                        <dt class="text-sm font-medium text-gray-500">Tags</dt>
                        <dd class="mt-1">
                          <div class="flex flex-wrap gap-2">
                            <span *ngFor="let tag of deal.tags" 
                                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              {{ tag }}
                            </span>
                          </div>
                        </dd>
                      </div>
                      
                      <div *ngIf="deal.notes">
                        <dt class="text-sm font-medium text-gray-500">Notes</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.notes }}</dd>
                      </div>
                      
                      <div>
                        <dt class="text-sm font-medium text-gray-500">Created</dt>
                        <dd class="mt-1 text-sm text-gray-900">{{ deal.createdAt | date:'medium' }}</dd>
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
                    
                    <div *ngIf="deal.activities.length === 0" class="text-center py-6">
                      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                      </svg>
                      <h3 class="mt-2 text-sm font-medium text-gray-900">No activities</h3>
                      <p class="mt-1 text-sm text-gray-500">Get started by adding the first activity.</p>
                    </div>
                    
                    <div *ngIf="deal.activities.length > 0" class="flow-root">
                      <ul class="-mb-8">
                        <li *ngFor="let activity of deal.activities; let last = last">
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
export class DealDetailComponent implements OnInit {
  deal$: Observable<Deal | null>;
  loading$: Observable<boolean>;
  dealId: string | null = null;

  constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute
  ) {
    this.deal$ = this.store.select(selectSelectedDeal);
    this.loading$ = this.store.select(selectDealsLoading);
  }

  ngOnInit(): void {
    this.dealId = this.route.snapshot.paramMap.get('id');
    if (this.dealId) {
      this.store.dispatch(DealActions.loadDeal({ id: this.dealId }));
    }
  }

  deleteDeal(id: string): void {
    if (confirm('Are you sure you want to delete this deal?')) {
      this.store.dispatch(DealActions.deleteDeal({ id }));
    }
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