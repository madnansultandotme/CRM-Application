import { createAction, props } from '@ngrx/store';
import { Contact, Company, ContactFilter } from '../../core/models/contact.model';

// Load contacts
export const loadContacts = createAction(
  '[Contact] Load Contacts',
  props<{ filter?: ContactFilter; page?: number; limit?: number }>()
);

export const loadContactsSuccess = createAction(
  '[Contact] Load Contacts Success',
  props<{ contacts: Contact[]; total: number }>()
);

export const loadContactsFailure = createAction(
  '[Contact] Load Contacts Failure',
  props<{ error: string }>()
);

// Load single contact
export const loadContact = createAction(
  '[Contact] Load Contact',
  props<{ id: string }>()
);

export const loadContactSuccess = createAction(
  '[Contact] Load Contact Success',
  props<{ contact: Contact }>()
);

export const loadContactFailure = createAction(
  '[Contact] Load Contact Failure',
  props<{ error: string }>()
);

// Create contact
export const createContact = createAction(
  '[Contact] Create Contact',
  props<{ contact: Partial<Contact> }>()
);

export const createContactSuccess = createAction(
  '[Contact] Create Contact Success',
  props<{ contact: Contact }>()
);

export const createContactFailure = createAction(
  '[Contact] Create Contact Failure',
  props<{ error: string }>()
);

// Update contact
export const updateContact = createAction(
  '[Contact] Update Contact',
  props<{ id: string; contact: Partial<Contact> }>()
);

export const updateContactSuccess = createAction(
  '[Contact] Update Contact Success',
  props<{ contact: Contact }>()
);

export const updateContactFailure = createAction(
  '[Contact] Update Contact Failure',
  props<{ error: string }>()
);

// Delete contact
export const deleteContact = createAction(
  '[Contact] Delete Contact',
  props<{ id: string }>()
);

export const deleteContactSuccess = createAction(
  '[Contact] Delete Contact Success',
  props<{ id: string }>()
);

export const deleteContactFailure = createAction(
  '[Contact] Delete Contact Failure',
  props<{ error: string }>()
);

// Companies
export const loadCompanies = createAction(
  '[Contact] Load Companies',
  props<{ search?: string; page?: number; limit?: number }>()
);

export const loadCompaniesSuccess = createAction(
  '[Contact] Load Companies Success',
  props<{ companies: Company[]; total: number }>()
);

export const loadCompaniesFailure = createAction(
  '[Contact] Load Companies Failure',
  props<{ error: string }>()
);