import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, exhaustMap, catchError } from 'rxjs/operators';
import { DealService } from '../../core/services/deal.service';
import * as DealActions from './deal.actions';

@Injectable()
export class DealEffects {
  loadDeals$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.loadDeals),
      exhaustMap(({ filter, page, limit }) =>
        this.dealService.getDeals(filter, page, limit).pipe(
          map(response => DealActions.loadDealsSuccess({
            deals: response.deals,
            total: response.total
          })),
          catchError(error => of(DealActions.loadDealsFailure({
            error: error.error?.message || 'Failed to load deals'
          })))
        )
      )
    )
  );

  loadDeal$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.loadDeal),
      exhaustMap(({ id }) =>
        this.dealService.getDeal(id).pipe(
          map(deal => DealActions.loadDealSuccess({ deal })),
          catchError(error => of(DealActions.loadDealFailure({
            error: error.error?.message || 'Failed to load deal'
          })))
        )
      )
    )
  );

  createDeal$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.createDeal),
      exhaustMap(({ deal }) =>
        this.dealService.createDeal(deal).pipe(
          map(createdDeal => DealActions.createDealSuccess({ deal: createdDeal })),
          catchError(error => of(DealActions.createDealFailure({
            error: error.error?.message || 'Failed to create deal'
          })))
        )
      )
    )
  );

  updateDeal$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.updateDeal),
      exhaustMap(({ id, deal }) =>
        this.dealService.updateDeal(id, deal).pipe(
          map(updatedDeal => DealActions.updateDealSuccess({ deal: updatedDeal })),
          catchError(error => of(DealActions.updateDealFailure({
            error: error.error?.message || 'Failed to update deal'
          })))
        )
      )
    )
  );

  moveDealToStage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.moveDealToStage),
      exhaustMap(({ dealId, stageId }) =>
        this.dealService.moveDealToStage(dealId, stageId).pipe(
          map(deal => DealActions.moveDealToStageSuccess({ deal })),
          catchError(error => of(DealActions.moveDealToStageFailure({
            error: error.error?.message || 'Failed to move deal'
          })))
        )
      )
    )
  );

  deleteDeal$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.deleteDeal),
      exhaustMap(({ id }) =>
        this.dealService.deleteDeal(id).pipe(
          map(() => DealActions.deleteDealSuccess({ id })),
          catchError(error => of(DealActions.deleteDealFailure({
            error: error.error?.message || 'Failed to delete deal'
          })))
        )
      )
    )
  );

  loadPipelines$ = createEffect(() =>
    this.actions$.pipe(
      ofType(DealActions.loadPipelines),
      exhaustMap(() =>
        this.dealService.getPipelines().pipe(
          map(pipelines => DealActions.loadPipelinesSuccess({ pipelines })),
          catchError(error => of(DealActions.loadPipelinesFailure({
            error: error.error?.message || 'Failed to load pipelines'
          })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private dealService: DealService
  ) {}
}