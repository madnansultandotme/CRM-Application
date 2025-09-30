import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';
import { ContactService } from '../../core/services/contact.service';
import * as ContactActions from './contact.actions';

@Injectable()
export class ContactEffects {
  loadContacts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.loadContacts),
      exhaustMap(({ filter, page, limit }) =>
        this.contactService.getContacts(filter, page, limit).pipe(
          map(response => ContactActions.loadContactsSuccess({
            contacts: response.contacts,
            total: response.total
          })),
          catchError(error => of(ContactActions.loadContactsFailure({
            error: error.error?.message || 'Failed to load contacts'
          })))
        )
      )
    )
  );

  loadContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.loadContact),
      exhaustMap(({ id }) =>
        this.contactService.getContact(id).pipe(
          map(contact => ContactActions.loadContactSuccess({ contact })),
          catchError(error => of(ContactActions.loadContactFailure({
            error: error.error?.message || 'Failed to load contact'
          })))
        )
      )
    )
  );

  createContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.createContact),
      exhaustMap(({ contact }) =>
        this.contactService.createContact(contact).pipe(
          map(createdContact => ContactActions.createContactSuccess({ contact: createdContact })),
          catchError(error => of(ContactActions.createContactFailure({
            error: error.error?.message || 'Failed to create contact'
          })))
        )
      )
    )
  );

  updateContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.updateContact),
      exhaustMap(({ id, contact }) =>
        this.contactService.updateContact(id, contact).pipe(
          map(updatedContact => ContactActions.updateContactSuccess({ contact: updatedContact })),
          catchError(error => of(ContactActions.updateContactFailure({
            error: error.error?.message || 'Failed to update contact'
          })))
        )
      )
    )
  );

  deleteContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.deleteContact),
      exhaustMap(({ id }) =>
        this.contactService.deleteContact(id).pipe(
          map(() => ContactActions.deleteContactSuccess({ id })),
          catchError(error => of(ContactActions.deleteContactFailure({
            error: error.error?.message || 'Failed to delete contact'
          })))
        )
      )
    )
  );

  loadCompanies$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.loadCompanies),
      exhaustMap(({ search, page, limit }) =>
        this.contactService.getCompanies(search, page, limit).pipe(
          map(response => ContactActions.loadCompaniesSuccess({
            companies: response.companies,
            total: response.total
          })),
          catchError(error => of(ContactActions.loadCompaniesFailure({
            error: error.error?.message || 'Failed to load companies'
          })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private contactService: ContactService
  ) {}
}