import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { DashboardPageComponent } from './pages/dashboard-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { RequestDetailPageComponent } from './pages/request-detail-page.component';
import { RequestFormPageComponent } from './pages/request-form-page.component';
import { RequestListPageComponent } from './pages/request-list-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: 'requests', component: RequestListPageComponent, canActivate: [authGuard] },
  { path: 'requests/new', component: RequestFormPageComponent, canActivate: [authGuard] },
  { path: 'requests/:id', component: RequestDetailPageComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' }
];
