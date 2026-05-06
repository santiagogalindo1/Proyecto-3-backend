import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';
import { LoginComponent } from './pages/login/login';
import { ListaComponent } from './pages/lista/lista';

export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'lista',
    component: ListaComponent,
    canActivate: [authGuard]
  }
];