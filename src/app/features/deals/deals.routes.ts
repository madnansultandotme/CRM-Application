import { Routes } from '@angular/router';

export const dealRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./deal-kanban/deal-kanban.component').then(m => m.DealKanbanComponent)
  },
  {
    path: 'list',
    loadComponent: () => import('./deal-list/deal-list.component').then(m => m.DealListComponent)
  },
  {
    path: 'new',
    loadComponent: () => import('./deal-form/deal-form.component').then(m => m.DealFormComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./deal-detail/deal-detail.component').then(m => m.DealDetailComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./deal-form/deal-form.component').then(m => m.DealFormComponent)
  }
];