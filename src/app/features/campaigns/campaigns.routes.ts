import { Routes } from '@angular/router';

export const campaignRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./campaign-list/campaign-list.component').then(m => m.CampaignListComponent)
  },
  {
    path: 'new',
    loadComponent: () => import('./campaign-form/campaign-form.component').then(m => m.CampaignFormComponent)
  },
  {
    path: ':id',
    loadComponent: () => import('./campaign-detail/campaign-detail.component').then(m => m.CampaignDetailComponent)
  }
];