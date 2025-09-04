import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { LoginEstudianteComponent } from './login-estudiante/login-estudiante';
import { LoginMaestroComponent } from './login-maestro/login-maestro';

export const routes: Routes = [
  { path: '', component: Dashboard },  // Página inicial
  { path: 'login-estudiante', component: LoginEstudianteComponent },
  { path: 'login-maestro', component: LoginMaestroComponent }
];
