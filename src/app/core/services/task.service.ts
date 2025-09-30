import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskFilter } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private readonly API_URL = '/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(filter?: TaskFilter, page = 1, limit = 20): Observable<{ tasks: Task[], total: number }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (filter) {
      if (filter.search) params = params.set('search', filter.search);
      if (filter.status?.length) params = params.set('status', filter.status.join(','));
      if (filter.priority?.length) params = params.set('priority', filter.priority.join(','));
      if (filter.assignedToId) params = params.set('assignedToId', filter.assignedToId);
      if (filter.linkedDealId) params = params.set('linkedDealId', filter.linkedDealId);
      if (filter.linkedContactId) params = params.set('linkedContactId', filter.linkedContactId);
    }

    return this.http.get<{ tasks: Task[], total: number }>(this.API_URL, { params });
  }

  getTask(id: string): Observable<Task> {
    return this.http.get<Task>(`${this.API_URL}/${id}`);
  }

  createTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(this.API_URL, task);
  }

  updateTask(id: string, task: Partial<Task>): Observable<Task> {
    return this.http.put<Task>(`${this.API_URL}/${id}`, task);
  }

  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  completeTask(id: string): Observable<Task> {
    return this.http.patch<Task>(`${this.API_URL}/${id}/complete`, {});
  }

  getTasksByDeal(dealId: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.API_URL}/deal/${dealId}`);
  }

  getTasksByContact(contactId: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.API_URL}/contact/${contactId}`);
  }
}