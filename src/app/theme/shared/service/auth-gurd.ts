import { Injectable,inject } from '@angular/core';
import {
  CanActivate,
  Router,
  UrlTree
} from '@angular/router';
import { Auth } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
 private router = inject(Router);
 private authService = inject(Auth);
  constructor() {}

  canActivate(): boolean | UrlTree {
    const isLoggedIn = this.authService.isLoggedIn; // Using signal
    return isLoggedIn ? true : this.router.parseUrl('/login');
  }
}