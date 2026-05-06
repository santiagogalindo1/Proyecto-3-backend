import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.html'
})
export class LoginComponent {

  auth = inject(AuthService);

  router = inject(Router);

  entrar() {

    this.auth.login();

    this.router.navigate(['lista']);
  }
}