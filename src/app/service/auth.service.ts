import { Injectable } from '@angular/core';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private router: Router) {}

  logIn(email: string, password: string): boolean {
    if (email === 'user' && password === 'pass') {
      localStorage.setItem('user', email);
      return true;
    }
    return false;
  }

  logOut(): void {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('user');
  }

  getUser(): string | null {
    return localStorage.getItem('user');
  }
}
