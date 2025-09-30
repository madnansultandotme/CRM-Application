import { createAction, props } from '@ngrx/store';
import { Deal, Pipeline, DealFilter } from '../../core/models/deal.model';

// Load deals
export const loadDeals = createAction(
  '[Deal] Load Deals',
  props<{ filter?: DealFilter; page?: number; limit?: number }>()
);

export const loadDealsSuccess = createAction(
  '[Deal] Load Deals Success',
  props<{ deals: Deal[]; total: number }>()
);

export const loadDealsFailure = createAction(
  '[Deal] Load Deals Failure',
  props<{ error: string }>()
);

// Load single deal
export const loadDeal = createAction(
  '[Deal] Load Deal',
  props<{ id: string }>()
);

export const loadDealSuccess = createAction(
  '[Deal] Load Deal Success',
  props<{ deal: Deal }>()
);

export const loadDealFailure = createAction(
  '[Deal] Load Deal Failure',
  props<{ error: string }>()
);

// Create deal
export const createDeal = createAction(
  '[Deal] Create Deal',
  props<{ deal: Partial<Deal> }>()
);

export const createDealSuccess = createAction(
  '[Deal] Create Deal Success',
  props<{ deal: Deal }>()
);

export const createDealFailure = createAction(
  '[Deal] Create Deal Failure',
  props<{ error: string }>()
);

// Update deal
export const updateDeal = createAction(
  '[Deal] Update Deal',
  props<{ id: string; deal: Partial<Deal> }>()
);

export const updateDealSuccess = createAction(
  '[Deal] Update Deal Success',
  props<{ deal: Deal }>()
);

export const updateDealFailure = createAction(
  '[Deal] Update Deal Failure',
  props<{ error: string }>()
);

// Move deal to stage
export const moveDealToStage = createAction(
  '[Deal] Move Deal To Stage',
  props<{ dealId: string; stageId: string }>()
);

export const moveDealToStageSuccess = createAction(
  '[Deal] Move Deal To Stage Success',
  props<{ deal: Deal }>()
);

export const moveDealToStageFailure = createAction(
  '[Deal] Move Deal To Stage Failure',
  props<{ error: string }>()
);

// Delete deal
export const deleteDeal = createAction(
  '[Deal] Delete Deal',
  props<{ id: string }>()
);

export const deleteDealSuccess = createAction(
  '[Deal] Delete Deal Success',
  props<{ id: string }>()
);

export const deleteDealFailure = createAction(
  '[Deal] Delete Deal Failure',
  props<{ error: string }>()
);

// Load pipelines
export const loadPipelines = createAction('[Deal] Load Pipelines');

export const loadPipelinesSuccess = createAction(
  '[Deal] Load Pipelines Success',
  props<{ pipelines: Pipeline[] }>()
);

export const loadPipelinesFailure = createAction(
  '[Deal] Load Pipelines Failure',
  props<{ error: string }>()
);