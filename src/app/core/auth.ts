import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  log = false;

  login() {
    this.log = true;
  }

  ok() {
    return this.log;
  }
}