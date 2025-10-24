import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Auth } from './auth.service';


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const token = auth.getToken(); // your method to get token

  if (token) {
    const cloned = req.clone({
      setHeaders: {
        token: `${token}`
      }
    });
    return next(cloned);
  }

  return next(req);
};