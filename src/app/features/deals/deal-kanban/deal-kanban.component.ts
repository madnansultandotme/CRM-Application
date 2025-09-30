import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Deal, Pipeline, DealStage } from '../../../core/models/deal.model';
import { selectAllDeals, selectAllPipelines, selectDealsLoading } from '../../../store/deals/deal.selectors';
import * as DealActions from '../../../store/deals/deal.actions';

@Component({
  selector: 'app-deal-kanban',
  standalone: true,
  imports: [CommonModule, RouterModule, DragDropModule, NavbarComponent],
  template: `
    <div class="min-h-screen bg-gray-50">
      <app-navbar></app-navbar>
      
      <div class="max-w-full mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Sales Pipeline</h1>
            <p class="mt-2 text-gray-600">Manage your deals through the sales process</p>
          </div>
          <div class="flex space-x-3">
            <a routerLink="/deals/list" 
               class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
              </svg>
              List View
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

        <!-- Pipeline Selector -->
        <div class="mb-6">
          <select 
            (change)="onPipelineChange($event)"
            class="block w-64 border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option *ngFor="let pipeline of pipelines$ | async" [value]="pipeline.id">
              {{ pipeline.name }} ({{ pipeline.type }})
            </option>
          </select>
        </div>

        <!-- Loading State -->
        <div *ngIf="loading$ | async" class="text-center py-12">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
          <p class="mt-2 text-gray-500">Loading pipeline...</p>
        </div>

        <!-- Kanban Board -->
        <div *ngIf="!(loading$ | async) && selectedPipeline" class="flex space-x-6 overflow-x-auto pb-6">
          <div 
            *ngFor="let stage of selectedPipeline.stages; trackBy: trackByStageId"
            class="flex-shrink-0 w-80"
          >
            <div class="bg-gray-100 rounded-lg p-4">
              <!-- Stage Header -->
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center">
                  <div 
                    class="w-3 h-3 rounded-full mr-2"
                    [style.background-color]="stage.color"
                  ></div>
                  <h3 class="text-sm font-medium text-gray-900">{{ stage.name }}</h3>
                  <span class="ml-2 text-xs text-gray-500 bg-gray-200 px-2 py-1 rounded-full">
                    {{ getDealsForStage(stage.id).length }}
                  </span>
                </div>
                <div class="text-xs text-gray-500">
                  {{ stage.probability }}% probability
                </div>
              </div>

              <!-- Deal Cards -->
              <div 
                cdkDropList
                [cdkDropListData]="getDealsForStage(stage.id)"
                [cdkDropListConnectedTo]="getConnectedLists()"
                (cdkDropListDropped)="onDrop($event)"
                class="min-h-[200px] space-y-3"
              >
                <div 
                  *ngFor="let deal of getDealsForStage(stage.id); trackBy: trackByDealId"
                  cdkDrag
                  class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-move hover:shadow-md transition-shadow"
                >
                  <div class="flex items-start justify-between mb-2">
                    <h4 class="text-sm font-medium text-gray-900 truncate">{{ deal.title }}</h4>
                    <div class="flex-shrink-0 ml-2">
                      <span class="text-xs text-gray-500">{{ deal.probability }}%</span>
                    </div>
                  </div>
                  
                  <div class="text-lg font-semibold text-green-600 mb-2">
                    {{ deal.value | currency }}
                  </div>
                  
                  <div class="flex items-center text-xs text-gray-500 mb-2">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    {{ deal.ownerName }}
                  </div>
                  
                  <div *ngIf="deal.contact" class="flex items-center text-xs text-gray-500 mb-2">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                    </svg>
                    {{ deal.contact.name }}
                  </div>
                  
                  <div class="flex items-center text-xs text-gray-500">
                    <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1h3z"></path>
                    </svg>
                    {{ deal.expectedCloseDate | date:'shortDate' }}
                  </div>
                  
                  <div *ngIf="deal.tags.length > 0" class="flex flex-wrap gap-1 mt-2">
                    <span *ngFor="let tag of deal.tags.slice(0, 2)" 
                          class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {{ tag }}
                    </span>
                    <span *ngIf="deal.tags.length > 2" 
                          class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      +{{ deal.tags.length - 2 }}
                    </span>
                  </div>

                  <!-- Deal Actions -->
                  <div class="flex justify-end mt-3 space-x-2">
                    <a [routerLink]="['/deals', deal.id]" 
                       class="text-indigo-600 hover:text-indigo-500 text-xs">
                      View
                    </a>
                    <a [routerLink]="['/deals', deal.id, 'edit']" 
                       class="text-gray-600 hover:text-gray-500 text-xs">
                      Edit
                    </a>
                  </div>
                </div>
              </div>

              <!-- Stage Total -->
              <div class="mt-4 pt-3 border-t border-gray-200">
                <div class="text-sm font-medium text-gray-900">
                  Total: {{ getStageTotal(stage.id) | currency }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!(loading$ | async) && !selectedPipeline" class="text-center py-12">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2-2V7a2 2 0 012-2h2a2 2 0 002 2v2a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 00-2 2h-2a2 2 0 00-2 2v6a2 2 0 01-2 2H9z"></path>
          </svg>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No pipeline selected</h3>
          <p class="mt-1 text-sm text-gray-500">Select a pipeline to view deals.</p>
        </div>
      </div>
    </div>
  `
})
export class DealKanbanComponent implements OnInit {
  deals$: Observable<Deal[]>;
  pipelines$: Observable<Pipeline[]>;
  loading$: Observable<boolean>;
  
  selectedPipeline: Pipeline | null = null;
  dealsByStage: { [stageId: string]: Deal[] } = {};

  constructor(private store: Store<AppState>) {
    this.deals$ = this.store.select(selectAllDeals);
    this.pipelines$ = this.store.select(selectAllPipelines);
    this.loading$ = this.store.select(selectDealsLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(DealActions.loadDeals({}));
    this.store.dispatch(DealActions.loadPipelines());

    // Subscribe to pipelines and select the first one
    this.pipelines$.subscribe(pipelines => {
      if (pipelines.length > 0 && !this.selectedPipeline) {
        this.selectedPipeline = pipelines[0];
        this.updateDealsByStage();
      }
    });

    // Subscribe to deals and update stage grouping
    this.deals$.subscribe(() => {
      this.updateDealsByStage();
    });
  }

  onPipelineChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const pipelineId = target.value;
    
    this.pipelines$.subscribe(pipelines => {
      this.selectedPipeline = pipelines.find(p => p.id === pipelineId) || null;
      this.updateDealsByStage();
    });
  }

  updateDealsByStage(): void {
    if (!this.selectedPipeline) return;

    this.deals$.pipe(
      map(deals => deals.filter(deal => deal.pipelineId === this.selectedPipeline!.id))
    ).subscribe(pipelineDeals => {
      this.dealsByStage = {};
      
      this.selectedPipeline!.stages.forEach(stage => {
        this.dealsByStage[stage.id] = pipelineDeals.filter(deal => deal.stage.id === stage.id);
      });
    });
  }

  getDealsForStage(stageId: string): Deal[] {
    return this.dealsByStage[stageId] || [];
  }

  getConnectedLists(): string[] {
    if (!this.selectedPipeline) return [];
    return this.selectedPipeline.stages.map(stage => stage.id);
  }

  getStageTotal(stageId: string): number {
    return this.getDealsForStage(stageId).reduce((total, deal) => total + deal.value, 0);
  }

  onDrop(event: CdkDragDrop<Deal[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // Update the deal's stage
      const deal = event.container.data[event.currentIndex];
      const newStageId = event.container.id;
      
      this.store.dispatch(DealActions.moveDealToStage({
        dealId: deal.id,
        stageId: newStageId
      }));
    }
  }

  trackByStageId(index: number, stage: DealStage): string {
    return stage.id;
  }

  trackByDealId(index: number, deal: Deal): string {
    return deal.id;
  }
}