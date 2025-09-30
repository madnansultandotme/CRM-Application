import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contact, Company, ContactFilter, ContactActivity } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly API_URL = '/api/contacts';
  private readonly COMPANY_API_URL = '/api/companies';

  constructor(private http: HttpClient) {}

  // Contact CRUD operations
  getContacts(filter?: ContactFilter, page = 1, limit = 20): Observable<{ contacts: Contact[], total: number }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (filter) {
      if (filter.search) params = params.set('search', filter.search);
      if (filter.status?.length) params = params.set('status', filter.status.join(','));
      if (filter.companyId) params = params.set('companyId', filter.companyId);
      if (filter.tags?.length) params = params.set('tags', filter.tags.join(','));
    }

    return this.http.get<{ contacts: Contact[], total: number }>(this.API_URL, { params });
  }

  getContact(id: string): Observable<Contact> {
    return this.http.get<Contact>(`${this.API_URL}/${id}`);
  }

  createContact(contact: Partial<Contact>): Observable<Contact> {
    return this.http.post<Contact>(this.API_URL, contact);
  }

  updateContact(id: string, contact: Partial<Contact>): Observable<Contact> {
    return this.http.put<Contact>(`${this.API_URL}/${id}`, contact);
  }

  deleteContact(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}`);
  }

  // Contact activities
  addActivity(contactId: string, activity: Partial<ContactActivity>): Observable<ContactActivity> {
    return this.http.post<ContactActivity>(`${this.API_URL}/${contactId}/activities`, activity);
  }

  // Company CRUD operations
  getCompanies(search?: string, page = 1, limit = 20): Observable<{ companies: Company[], total: number }> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (search) params = params.set('search', search);

    return this.http.get<{ companies: Company[], total: number }>(this.COMPANY_API_URL, { params });
  }

  getCompany(id: string): Observable<Company> {
    return this.http.get<Company>(`${this.COMPANY_API_URL}/${id}`);
  }

  createCompany(company: Partial<Company>): Observable<Company> {
    return this.http.post<Company>(this.COMPANY_API_URL, company);
  }

  updateCompany(id: string, company: Partial<Company>): Observable<Company> {
    return this.http.put<Company>(`${this.COMPANY_API_URL}/${id}`, company);
  }

  deleteCompany(id: string): Observable<void> {
    return this.http.delete<void>(`${this.COMPANY_API_URL}/${id}`);
  }

  // Import/Export
  importContacts(file: File): Observable<{ imported: number, errors: string[] }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ imported: number, errors: string[] }>(`${this.API_URL}/import`, formData);
  }

  exportContacts(filter?: ContactFilter): Observable<Blob> {
    let params = new HttpParams();
    if (filter) {
      if (filter.search) params = params.set('search', filter.search);
      if (filter.status?.length) params = params.set('status', filter.status.join(','));
    }

    return this.http.get(`${this.API_URL}/export`, { 
      params, 
      responseType: 'blob' 
    });
  }
}