import { Routes } from '@angular/router';
import { authGuard } from './auth/guards/auth.guard';
import { DashboardComponent } from './dashboard/dashboard';
import { DoctorListComponent } from './medical/pages/doctor-list/doctor-list';
import { AppointmentDashboardComponent } from './medical/pages/appointment-dashboard/appointment-dashboard';

export const routes: Routes = [
  { 
    path: 'auth', 
    loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule) 
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },
  {
    path: 'doctors',
    component: DoctorListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'appointments',
    component: AppointmentDashboardComponent,
    canActivate: [authGuard]
  },
  // Si alguien entra a la página vacía, lo mandamos al dashboard
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  // Si alguien escribe una ruta rara, lo mandamos al login
  { path: '**', redirectTo: 'auth/login' }
];