import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Deal, Pipeline } from '../../../core/models/deal.model';
import { Contact } from '../../../core/models/contact.model';
import { selectSelectedDeal, selectAllPipelines } from '../../../store/deals/deal.selectors';
import { selectAllContacts } from '../../../store/contacts/contact.selectors';
import * as DealActions from '../../../store/deals/deal.actions';
import * as ContactActions from '../../../store/contacts/contact.actions';

@Component({
  selector: 'app-deal-form',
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
                  <a routerLink="/deals" class="text-gray-400 hover:text-gray-500">
                    <svg class="flex-shrink-0 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                    </svg>
                    <span class="sr-only">Deals</span>
                  </a>
                </li>
                <li>
                  <div class="flex items-center">
                    <svg class="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="ml-4 text-sm font-medium text-gray-500">
                      {{ isEditMode ? 'Edit Deal' : 'New Deal' }}
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
            <h1 class="mt-2 text-3xl font-bold text-gray-900">
              {{ isEditMode ? 'Edit Deal' : 'Create New Deal' }}
            </h1>
          </div>

          <!-- Form -->
          <div class="bg-white shadow rounded-lg">
            <form [formGroup]="dealForm" (ngSubmit)="onSubmit()">
              <div class="px-4 py-5 sm:p-6">
                <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <!-- Title -->
                  <div class="sm:col-span-2">
                    <label for="title" class="block text-sm font-medium text-gray-700">
                      Deal Title *
                    </label>
                    <div class="mt-1">
                      <input
                        type="text"
                        id="title"
                        formControlName="title"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="dealForm.get('title')?.invalid && dealForm.get('title')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Title is required
                      </div>
                    </div>
                  </div>

                  <!-- Value -->
                  <div class="sm:col-span-1">
                    <label for="value" class="block text-sm font-medium text-gray-700">
                      Deal Value *
                    </label>
                    <div class="mt-1 relative rounded-md shadow-sm">
                      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span class="text-gray-500 sm:text-sm">$</span>
                      </div>
                      <input
                        type="number"
                        id="value"
                        formControlName="value"
                        class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md"
                        placeholder="0.00"
                      />
                      <div *ngIf="dealForm.get('value')?.invalid && dealForm.get('value')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Value is required and must be positive
                      </div>
                    </div>
                  </div>

                  <!-- Probability -->
                  <div class="sm:col-span-1">
                    <label for="probability" class="block text-sm font-medium text-gray-700">
                      Probability (%) *
                    </label>
                    <div class="mt-1">
                      <input
                        type="number"
                        id="probability"
                        formControlName="probability"
                        min="0"
                        max="100"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="dealForm.get('probability')?.invalid && dealForm.get('probability')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Probability must be between 0 and 100
                      </div>
                    </div>
                  </div>

                  <!-- Pipeline -->
                  <div class="sm:col-span-1">
                    <label for="pipelineId" class="block text-sm font-medium text-gray-700">
                      Pipeline *
                    </label>
                    <div class="mt-1">
                      <select
                        id="pipelineId"
                        formControlName="pipelineId"
                        (change)="onPipelineChange($event)"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a pipeline</option>
                        <option *ngFor="let pipeline of pipelines$ | async" [value]="pipeline.id">
                          {{ pipeline.name }} ({{ pipeline.type }})
                        </option>
                      </select>
                      <div *ngIf="dealForm.get('pipelineId')?.invalid && dealForm.get('pipelineId')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Pipeline is required
                      </div>
                    </div>
                  </div>

                  <!-- Stage -->
                  <div class="sm:col-span-1">
                    <label for="stageId" class="block text-sm font-medium text-gray-700">
                      Stage *
                    </label>
                    <div class="mt-1">
                      <select
                        id="stageId"
                        formControlName="stageId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a stage</option>
                        <option *ngFor="let stage of availableStages" [value]="stage.id">
                          {{ stage.name }} ({{ stage.probability }}%)
                        </option>
                      </select>
                      <div *ngIf="dealForm.get('stageId')?.invalid && dealForm.get('stageId')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Stage is required
                      </div>
                    </div>
                  </div>

                  <!-- Contact -->
                  <div class="sm:col-span-1">
                    <label for="contactId" class="block text-sm font-medium text-gray-700">
                      Contact *
                    </label>
                    <div class="mt-1">
                      <select
                        id="contactId"
                        formControlName="contactId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a contact</option>
                        <option *ngFor="let contact of contacts$ | async" [value]="contact.id">
                          {{ contact.name }} ({{ contact.email }})
                        </option>
                      </select>
                      <div *ngIf="dealForm.get('contactId')?.invalid && dealForm.get('contactId')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Contact is required
                      </div>
                    </div>
                  </div>

                  <!-- Expected Close Date -->
                  <div class="sm:col-span-1">
                    <label for="expectedCloseDate" class="block text-sm font-medium text-gray-700">
                      Expected Close Date *
                    </label>
                    <div class="mt-1">
                      <input
                        type="date"
                        id="expectedCloseDate"
                        formControlName="expectedCloseDate"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="dealForm.get('expectedCloseDate')?.invalid && dealForm.get('expectedCloseDate')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Expected close date is required
                      </div>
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

                  <!-- Notes -->
                  <div class="sm:col-span-2">
                    <label for="notes" class="block text-sm font-medium text-gray-700">
                      Notes
                    </label>
                    <div class="mt-1">
                      <textarea
                        id="notes"
                        rows="4"
                        formControlName="notes"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      ></textarea>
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
                    [disabled]="dealForm.invalid"
                    class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {{ isEditMode ? 'Update Deal' : 'Create Deal' }}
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
export class DealFormComponent implements OnInit {
  dealForm!: FormGroup;
  isEditMode = false;
  dealId: string | null = null;
  selectedDeal$: Observable<Deal | null>;
  pipelines$: Observable<Pipeline[]>;
  contacts$: Observable<Contact[]>;
  availableStages: any[] = [];

  constructor(
    private fb: FormBuilder,
    private store: Store<AppState>,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.selectedDeal$ = this.store.select(selectSelectedDeal);
    this.pipelines$ = this.store.select(selectAllPipelines);
    this.contacts$ = this.store.select(selectAllContacts);
  }

  ngOnInit(): void {
    this.dealId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.dealId && this.route.snapshot.url.some(segment => segment.path === 'edit');

    this.initializeForm();
    this.loadData();

    if (this.isEditMode && this.dealId) {
      this.store.dispatch(DealActions.loadDeal({ id: this.dealId }));
      this.selectedDeal$.subscribe(deal => {
        if (deal) {
          this.populateForm(deal);
        }
      });
    }
  }

  initializeForm(): void {
    this.dealForm = this.fb.group({
      title: ['', [Validators.required]],
      value: ['', [Validators.required, Validators.min(0)]],
      probability: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
      pipelineId: ['', [Validators.required]],
      stageId: ['', [Validators.required]],
      contactId: ['', [Validators.required]],
      expectedCloseDate: ['', [Validators.required]],
      tagsInput: [''],
      notes: ['']
    });
  }

  populateForm(deal: Deal): void {
    this.dealForm.patchValue({
      title: deal.title,
      value: deal.value,
      probability: deal.probability,
      pipelineId: deal.pipelineId,
      stageId: deal.stage.id,
      contactId: deal.contactId,
      expectedCloseDate: new Date(deal.expectedCloseDate).toISOString().split('T')[0],
      tagsInput: deal.tags.join(', '),
      notes: deal.notes || ''
    });

    // Update available stages for the selected pipeline
    this.onPipelineChange({ target: { value: deal.pipelineId } } as any);
  }

  loadData(): void {
    this.store.dispatch(DealActions.loadPipelines());
    this.store.dispatch(ContactActions.loadContacts({}));
  }

  onPipelineChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const pipelineId = target.value;
    
    this.pipelines$.subscribe(pipelines => {
      const selectedPipeline = pipelines.find(p => p.id === pipelineId);
      this.availableStages = selectedPipeline ? selectedPipeline.stages : [];
      
      // Reset stage selection
      this.dealForm.patchValue({ stageId: '' });
    });
  }

  onSubmit(): void {
    if (this.dealForm.valid) {
      const formValue = this.dealForm.value;
      const dealData = {
        ...formValue,
        tags: formValue.tagsInput ? formValue.tagsInput.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag) : [],
        expectedCloseDate: new Date(formValue.expectedCloseDate)
      };

      delete dealData.tagsInput;

      if (this.isEditMode && this.dealId) {
        this.store.dispatch(DealActions.updateDeal({
          id: this.dealId,
          deal: dealData
        }));
      } else {
        this.store.dispatch(DealActions.createDeal({ deal: dealData }));
      }

      this.router.navigate(['/deals']);
    }
  }

  cancel(): void {
    this.router.navigate(['/deals']);
  }
}