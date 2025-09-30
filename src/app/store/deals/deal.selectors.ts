import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DealState, dealAdapter, pipelineAdapter } from './deal.reducer';

export const selectDealState = createFeatureSelector<DealState>('deals');

// Deal selectors
export const selectDealEntityState = createSelector(
  selectDealState,
  (state) => state.deals
);

export const {
  selectIds: selectDealIds,
  selectEntities: selectDealEntities,
  selectAll: selectAllDeals,
  selectTotal: selectDealsTotal
} = dealAdapter.getSelectors(selectDealEntityState);

export const selectDealsLoading = createSelector(
  selectDealEntityState,
  (state) => state.loading
);

export const selectDealsError = createSelector(
  selectDealEntityState,
  (state) => state.error
);

export const selectSelectedDealId = createSelector(
  selectDealEntityState,
  (state) => state.selectedDealId
);

export const selectSelectedDeal = createSelector(
  selectDealEntities,
  selectSelectedDealId,
  (entities, selectedId) => selectedId ? entities[selectedId] : null
);

// Pipeline selectors
export const selectPipelineEntityState = createSelector(
  selectDealState,
  (state) => state.pipelines
);

export const {
  selectIds: selectPipelineIds,
  selectEntities: selectPipelineEntities,
  selectAll: selectAllPipelines,
  selectTotal: selectPipelinesTotal
} = pipelineAdapter.getSelectors(selectPipelineEntityState);

export const selectPipelinesLoading = createSelector(
  selectPipelineEntityState,
  (state) => state.loading
);

export const selectPipelinesError = createSelector(
  selectPipelineEntityState,
  (state) => state.error
);

// Combined selectors
export const selectDealsByStage = createSelector(
  selectAllDeals,
  selectAllPipelines,
  (deals, pipelines) => {
    const result: { [stageId: string]: any[] } = {};
    
    pipelines.forEach(pipeline => {
      pipeline.stages.forEach(stage => {
        result[stage.id] = deals.filter(deal => 
          deal.pipelineId === pipeline.id && 
          deal.stage.id === stage.id
        );
      });
    });
    
    return result;
  }
);