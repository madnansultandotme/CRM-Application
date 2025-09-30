import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { AppState } from '../../../store';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';
import { Contact, ContactStatus, Company } from '../../../core/models/contact.model';
import { selectSelectedContact, selectAllCompanies } from '../../../store/contacts/contact.selectors';
import * as ContactActions from '../../../store/contacts/contact.actions';

@Component({
  selector: 'app-contact-form',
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
                  <a routerLink="/contacts" class="text-gray-400 hover:text-gray-500">
                    <svg class="flex-shrink-0 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                    </svg>
                    <span class="sr-only">Contacts</span>
                  </a>
                </li>
                <li>
                  <div class="flex items-center">
                    <svg class="flex-shrink-0 h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="ml-4 text-sm font-medium text-gray-500">
                      {{ isEditMode ? 'Edit Contact' : 'New Contact' }}
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
            <h1 class="mt-2 text-3xl font-bold text-gray-900">
              {{ isEditMode ? 'Edit Contact' : 'Create New Contact' }}
            </h1>
          </div>

          <!-- Form -->
          <div class="bg-white shadow rounded-lg">
            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()">
              <div class="px-4 py-5 sm:p-6">
                <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <!-- Name -->
                  <div class="sm:col-span-1">
                    <label for="name" class="block text-sm font-medium text-gray-700">
                      Full Name *
                    </label>
                    <div class="mt-1">
                      <input
                        type="text"
                        id="name"
                        formControlName="name"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="contactForm.get('name')?.invalid && contactForm.get('name')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Name is required
                      </div>
                    </div>
                  </div>

                  <!-- Email -->
                  <div class="sm:col-span-1">
                    <label for="email" class="block text-sm font-medium text-gray-700">
                      Email Address *
                    </label>
                    <div class="mt-1">
                      <input
                        type="email"
                        id="email"
                        formControlName="email"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                      <div *ngIf="contactForm.get('email')?.invalid && contactForm.get('email')?.touched" 
                           class="text-red-500 text-sm mt-1">
                        Valid email is required
                      </div>
                    </div>
                  </div>

                  <!-- Phone -->
                  <div class="sm:col-span-1">
                    <label for="phone" class="block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <div class="mt-1">
                      <input
                        type="tel"
                        id="phone"
                        formControlName="phone"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      />
                    </div>
                  </div>

                  <!-- Status -->
                  <div class="sm:col-span-1">
                    <label for="status" class="block text-sm font-medium text-gray-700">
                      Status *
                    </label>
                    <div class="mt-1">
                      <select
                        id="status"
                        formControlName="status"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="Lead">Lead</option>
                        <option value="Prospect">Prospect</option>
                        <option value="Customer">Customer</option>
                        <option value="Partner">Partner</option>
                      </select>
                    </div>
                  </div>

                  <!-- Company -->
                  <div class="sm:col-span-1">
                    <label for="companyId" class="block text-sm font-medium text-gray-700">
                      Company
                    </label>
                    <div class="mt-1">
                      <select
                        id="companyId"
                        formControlName="companyId"
                        class="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-md"
                      >
                        <option value="">Select a company</option>
                        <option *ngFor="let company of companies$ | async" [value]="company.id">
                          {{ company.name }}
                        </option>
                      </select>
                    </div>
                  </div>

                  <!-- Tags -->
                  <div class="sm:col-span-1">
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
                    [disabled]="contactForm.invalid"
                    class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {{ isEditMode ? 'Update Contact' : 'Create Contact' }}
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
export class ContactFormComponent implements OnInit {
  contactForm!: FormGroup;
  isEditMode = false;
  contactId: string | null = null;
  selectedContact$: Observable<Contact | null>;
  companies$: Observable<Company[]>;

  constructor(
    private fb: FormBuilder,
    private store: Store<AppState>,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.selectedContact$ = this.store.select(selectSelectedContact);
    this.companies$ = this.store.select(selectAllCompanies);
  }

  ngOnInit(): void {
    this.contactId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.contactId && this.route.snapshot.url.some(segment => segment.path === 'edit');

    this.initializeForm();
    this.loadCompanies();

    if (this.isEditMode && this.contactId) {
      this.store.dispatch(ContactActions.loadContact({ id: this.contactId }));
      this.selectedContact$.subscribe(contact => {
        if (contact) {
          this.populateForm(contact);
        }
      });
    }
  }

  initializeForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      status: ['Lead', [Validators.required]],
      companyId: [''],
      tagsInput: [''],
      notes: ['']
    });
  }

  populateForm(contact: Contact): void {
    this.contactForm.patchValue({
      name: contact.name,
      email: contact.email,
      phone: contact.phone || '',
      status: contact.status,
      companyId: contact.companyId || '',
      tagsInput: contact.tags.join(', '),
      notes: contact.notes || ''
    });
  }

  loadCompanies(): void {
    this.store.dispatch(ContactActions.loadCompanies({}));
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      const formValue = this.contactForm.value;
      const contactData = {
        ...formValue,
        tags: formValue.tagsInput ? formValue.tagsInput.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag) : [],
        companyId: formValue.companyId || undefined
      };

      delete contactData.tagsInput;

      if (this.isEditMode && this.contactId) {
        this.store.dispatch(ContactActions.updateContact({
          id: this.contactId,
          contact: contactData
        }));
      } else {
        this.store.dispatch(ContactActions.createContact({ contact: contactData }));
      }

      this.router.navigate(['/contacts']);
    }
  }

  cancel(): void {
    this.router.navigate(['/contacts']);
  }
}