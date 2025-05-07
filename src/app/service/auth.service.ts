import { Injectable } from '@angular/core';
import {Router} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment.development';
import {Observable} from 'rxjs';
import {SignInUserResponse} from '../model/sign-in-user-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  logIn(email: string, password: string):Observable<SignInUserResponse>  {
    return this.http.post<SignInUserResponse>(`${environment.usersApi}/SignIn`, {email, password});
  }

  logOut(): void {
    localStorage.removeItem('userId');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('userId');
  }

  getUser(): string | null {
    return localStorage.getItem('userId');
  }
}
