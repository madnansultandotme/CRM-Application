import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { Contact, Company } from '../../core/models/contact.model';
import * as ContactActions from './contact.actions';

// Contact entity adapter
export const contactAdapter: EntityAdapter<Contact> = createEntityAdapter<Contact>();

export interface ContactEntityState extends EntityState<Contact> {
  selectedContactId: string | null;
  loading: boolean;
  error: string | null;
  total: number;
}

// Company entity adapter
export const companyAdapter: EntityAdapter<Company> = createEntityAdapter<Company>();

export interface CompanyEntityState extends EntityState<Company> {
  loading: boolean;
  error: string | null;
  total: number;
}

export interface ContactState {
  contacts: ContactEntityState;
  companies: CompanyEntityState;
}

const initialContactState: ContactEntityState = contactAdapter.getInitialState({
  selectedContactId: null,
  loading: false,
  error: null,
  total: 0
});

const initialCompanyState: CompanyEntityState = companyAdapter.getInitialState({
  loading: false,
  error: null,
  total: 0
});

export const initialState: ContactState = {
  contacts: initialContactState,
  companies: initialCompanyState
};

export const contactReducer = createReducer(
  initialState,
  // Load contacts
  on(ContactActions.loadContacts, (state) => ({
    ...state,
    contacts: {
      ...state.contacts,
      loading: true,
      error: null
    }
  })),
  on(ContactActions.loadContactsSuccess, (state, { contacts, total }) => ({
    ...state,
    contacts: contactAdapter.setAll(contacts, {
      ...state.contacts,
      loading: false,
      total
    })
  })),
  on(ContactActions.loadContactsFailure, (state, { error }) => ({
    ...state,
    contacts: {
      ...state.contacts,
      loading: false,
      error
    }
  })),
  // Load single contact
  on(ContactActions.loadContact, (state) => ({
    ...state,
    contacts: {
      ...state.contacts,
      loading: true,
      error: null
    }
  })),
  on(ContactActions.loadContactSuccess, (state, { contact }) => ({
    ...state,
    contacts: contactAdapter.upsertOne(contact, {
      ...state.contacts,
      selectedContactId: contact.id,
      loading: false
    })
  })),
  // Create contact
  on(ContactActions.createContactSuccess, (state, { contact }) => ({
    ...state,
    contacts: contactAdapter.addOne(contact, state.contacts)
  })),
  // Update contact
  on(ContactActions.updateContactSuccess, (state, { contact }) => ({
    ...state,
    contacts: contactAdapter.updateOne(
      { id: contact.id, changes: contact },
      state.contacts
    )
  })),
  // Delete contact
  on(ContactActions.deleteContactSuccess, (state, { id }) => ({
    ...state,
    contacts: contactAdapter.removeOne(id, state.contacts)
  })),
  // Load companies
  on(ContactActions.loadCompanies, (state) => ({
    ...state,
    companies: {
      ...state.companies,
      loading: true,
      error: null
    }
  })),
  on(ContactActions.loadCompaniesSuccess, (state, { companies, total }) => ({
    ...state,
    companies: companyAdapter.setAll(companies, {
      ...state.companies,
      loading: false,
      total
    })
  })),
  on(ContactActions.loadCompaniesFailure, (state, { error }) => ({
    ...state,
    companies: {
      ...state.companies,
      loading: false,
      error
    }
  }))
);