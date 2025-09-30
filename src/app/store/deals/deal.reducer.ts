import { createReducer, on } from '@ngrx/store';
import { createEntityAdapter, EntityAdapter, EntityState } from '@ngrx/entity';
import { Deal, Pipeline } from '../../core/models/deal.model';
import * as DealActions from './deal.actions';

// Deal entity adapter
export const dealAdapter: EntityAdapter<Deal> = createEntityAdapter<Deal>();

export interface DealEntityState extends EntityState<Deal> {
  selectedDealId: string | null;
  loading: boolean;
  error: string | null;
  total: number;
}

// Pipeline entity adapter
export const pipelineAdapter: EntityAdapter<Pipeline> = createEntityAdapter<Pipeline>();

export interface PipelineEntityState extends EntityState<Pipeline> {
  loading: boolean;
  error: string | null;
}

export interface DealState {
  deals: DealEntityState;
  pipelines: PipelineEntityState;
}

const initialDealState: DealEntityState = dealAdapter.getInitialState({
  selectedDealId: null,
  loading: false,
  error: null,
  total: 0
});

const initialPipelineState: PipelineEntityState = pipelineAdapter.getInitialState({
  loading: false,
  error: null
});

export const initialState: DealState = {
  deals: initialDealState,
  pipelines: initialPipelineState
};

export const dealReducer = createReducer(
  initialState,
  // Load deals
  on(DealActions.loadDeals, (state) => ({
    ...state,
    deals: {
      ...state.deals,
      loading: true,
      error: null
    }
  })),
  on(DealActions.loadDealsSuccess, (state, { deals, total }) => ({
    ...state,
    deals: dealAdapter.setAll(deals, {
      ...state.deals,
      loading: false,
      total
    })
  })),
  on(DealActions.loadDealsFailure, (state, { error }) => ({
    ...state,
    deals: {
      ...state.deals,
      loading: false,
      error
    }
  })),
  // Load single deal
  on(DealActions.loadDeal, (state) => ({
    ...state,
    deals: {
      ...state.deals,
      loading: true,
      error: null
    }
  })),
  on(DealActions.loadDealSuccess, (state, { deal }) => ({
    ...state,
    deals: dealAdapter.upsertOne(deal, {
      ...state.deals,
      selectedDealId: deal.id,
      loading: false
    })
  })),
  // Create deal
  on(DealActions.createDealSuccess, (state, { deal }) => ({
    ...state,
    deals: dealAdapter.addOne(deal, state.deals)
  })),
  // Update deal
  on(DealActions.updateDealSuccess, DealActions.moveDealToStageSuccess, (state, { deal }) => ({
    ...state,
    deals: dealAdapter.updateOne(
      { id: deal.id, changes: deal },
      state.deals
    )
  })),
  // Delete deal
  on(DealActions.deleteDealSuccess, (state, { id }) => ({
    ...state,
    deals: dealAdapter.removeOne(id, state.deals)
  })),
  // Load pipelines
  on(DealActions.loadPipelines, (state) => ({
    ...state,
    pipelines: {
      ...state.pipelines,
      loading: true,
      error: null
    }
  })),
  on(DealActions.loadPipelinesSuccess, (state, { pipelines }) => ({
    ...state,
    pipelines: pipelineAdapter.setAll(pipelines, {
      ...state.pipelines,
      loading: false
    })
  })),
  on(DealActions.loadPipelinesFailure, (state, { error }) => ({
    ...state,
    pipelines: {
      ...state.pipelines,
      loading: false,
      error
    }
  }))
);