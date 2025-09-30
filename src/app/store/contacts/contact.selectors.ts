import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ContactState, contactAdapter, companyAdapter } from './contact.reducer';

export const selectContactState = createFeatureSelector<ContactState>('contacts');

// Contact selectors
export const selectContactEntityState = createSelector(
  selectContactState,
  (state) => state.contacts
);

export const {
  selectIds: selectContactIds,
  selectEntities: selectContactEntities,
  selectAll: selectAllContacts,
  selectTotal: selectContactsTotal
} = contactAdapter.getSelectors(selectContactEntityState);

export const selectContactsLoading = createSelector(
  selectContactEntityState,
  (state) => state.loading
);

export const selectContactsError = createSelector(
  selectContactEntityState,
  (state) => state.error
);

export const selectSelectedContactId = createSelector(
  selectContactEntityState,
  (state) => state.selectedContactId
);

export const selectSelectedContact = createSelector(
  selectContactEntities,
  selectSelectedContactId,
  (entities, selectedId) => selectedId ? entities[selectedId] : null
);

// Company selectors
export const selectCompanyEntityState = createSelector(
  selectContactState,
  (state) => state.companies
);

export const {
  selectIds: selectCompanyIds,
  selectEntities: selectCompanyEntities,
  selectAll: selectAllCompanies,
  selectTotal: selectCompaniesTotal
} = companyAdapter.getSelectors(selectCompanyEntityState);

export const selectCompaniesLoading = createSelector(
  selectCompanyEntityState,
  (state) => state.loading
);

export const selectCompaniesError = createSelector(
  selectCompanyEntityState,
  (state) => state.error
);