import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Deal, Pipeline, DealFilter, DealActivity } from '../models/deal.model';

@Injectable({
  providedIn: 'root'
})
export class DealService {
  private readonly API_URL = '/api/deals';
  private readonly PIPELINE_API_URL = '/api/pipelines';

  constructor(private http: HttpClient) {}

  // Deal CRUD operations
  getDeals(filter?: DealFilter, page = 1, limit = 20): Observable<{ deals: Deal[], total: number }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (filter) {
      if (filter.search) params = params.set('search', filter.search);
      if (filter.stages?.length) params = params.set('stages', filter.stages.join(','));
      if (filter.ownerId) params = params.set('ownerId', filter.ownerId);
      if (filter.pipelineId) params = params.set('pipelineId', filter.pipelineId);
    }

    return this.http.get<{ deals: Deal[], total: number }>(this.API_URL, { params });
  }

  getDeal(id: string): Observable<Deal> {
    return this.http.get<Deal>(`${this.API_URL}/${id}`);
  }

  createDeal(deal: Partial<Deal>): Observable<Deal> {
    return this.http.post<Deal>(this.API_URL, deal);
  }

  updateDeal(id: string, deal: Partial<Deal>): Observable<Deal> {
    return this.http.put<Deal>(`${this.API_URL}/${id}`, deal);
  }

  deleteDeal(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  // Deal stage management
  moveDealToStage(dealId: string, stageId: string): Observable<Deal> {
    return this.http.patch<Deal>(`${this.API_URL}/${dealId}/stage`, { stageId });
  }

  // Deal activities
  addActivity(dealId: string, activity: Partial<DealActivity>): Observable<DealActivity> {
    return this.http.post<DealActivity>(`${this.API_URL}/${dealId}/activities`, activity);
  }

  // Pipeline CRUD operations
  getPipelines(): Observable<Pipeline[]> {
    return this.http.get<Pipeline[]>(this.PIPELINE_API_URL);
  }

  getPipeline(id: string): Observable<Pipeline> {
    return this.http.get<Pipeline>(`${this.PIPELINE_API_URL}/${id}`);
  }

  createPipeline(pipeline: Partial<Pipeline>): Observable<Pipeline> {
    return this.http.post<Pipeline>(this.PIPELINE_API_URL, pipeline);
  }

  updatePipeline(id: string, pipeline: Partial<Pipeline>): Observable<Pipeline> {
    return this.http.put<Pipeline>(`${this.PIPELINE_API_URL}/${id}`, pipeline);
  }

  deletePipeline(id: string): Observable<void> {
    return this.http.delete<void>(`${this.PIPELINE_API_URL}/${id}`);
  }

  // Analytics
  getPipelineAnalytics(pipelineId: string, dateRange?: { start: Date, end: Date }): Observable<any> {
    let params = new HttpParams();
    if (dateRange) {
      params = params.set('startDate', dateRange.start.toISOString());
      params = params.set('endDate', dateRange.end.toISOString());
    }

    return this.http.get(`${this.PIPELINE_API_URL}/${pipelineId}/analytics`, { params });
  }
}