import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes)
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.dashboardRoutes)
  },
  {
    path: 'contacts',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/contacts/contacts.routes').then(m => m.contactRoutes)
  },
  {
    path: 'deals',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/deals/deals.routes').then(m => m.dealRoutes)
  },
  {
    path: 'tasks',
    canActivate: [AuthGuard],
    loadChildren: () => import('./features/tasks/tasks.routes').then(m => m.taskRoutes)
  },
  {
    path: 'campaigns',
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin', 'Manager'] },
    loadChildren: () => import('./features/campaigns/campaigns.routes').then(m => m.campaignRoutes)
  },
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];