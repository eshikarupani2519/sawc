import { Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'admin/login',
    pathMatch: 'full',
  },
    {
    path: 'admin/login',
    loadComponent: () =>
      import('./components/login/login').then(m => m.Login),
    
  },
  {
    path: 'admin',
    canActivate: [AuthGuard],
    children: [
      {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard').then(m => m.Dashboard),
    
  },
  {
    path: 'ngo-form',
    loadComponent: () =>
      import('./components/ngo-form/ngo-form').then(m => m.NgoForm),
  },
  {
    path: 'ngo-form/:id',
    loadComponent: () =>
      import('./components/ngo-form/ngo-form').then(m => m.NgoForm),
  },
  {
    path: 'volunteer-form',
    loadComponent: () =>
      import('./components/volunteer-form/volunteer-form').then(m => m.VolunteerForm),
  },
  {
    path: 'volunteer-form/:id',
    loadComponent: () =>
      import('./components/volunteer-form/volunteer-form').then(m => m.VolunteerForm),
  },
  {
    path: 'list/:type',
    loadComponent: () =>
      import('./components/list/list').then(m => m.List),
  },
  {
    path: ':type/:id',
    loadComponent: () =>
      import('./components/data-view/data-view').then(m => m.DataView),
  },
    ]
  }
  
];
