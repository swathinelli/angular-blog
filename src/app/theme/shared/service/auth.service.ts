import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal} from '@angular/core';
import {  Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private http = inject(HttpClient);
  private router = inject(Router);
  private _loggedIn  = signal(false); // initial value
  private _token  = signal(''); // initial value

  constructor() {}


  logout(): void {
    console.log('Logging out user');
    localStorage.removeItem('token');
    this._loggedIn.set(false)
    this.router.navigate(['/login'])
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
    this._token.set(token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
  
  get isLoggedIn() {
    return this._loggedIn();
  }
   get isToken() {
    return this._token;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateLogin(status:any){
  this._loggedIn.set(status)
  }
}
