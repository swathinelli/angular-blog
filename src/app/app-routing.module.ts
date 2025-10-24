// angular import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Project import
import { AdminComponent } from './theme/layouts/admin-layout/admin-layout.component';
import { GuestLayoutComponent } from './theme/layouts/guest-layout/guest-layout.component';
import { AuthGuard } from './theme/shared/service/auth-gurd';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: '/dashboard/home',
        pathMatch: 'full'
      },
      {
        path: 'dashboard/home',
        loadComponent: () => import('./demo/dashboard/default/default.component').then((c) => c.DefaultComponent),
               canActivate: [AuthGuard] 

      },
   
      // {
      //   path: 'users',
      //   loadComponent: () => import('./demo/others/sample-page/sample-page.component').then((c) => c.SamplePageComponent)
      // },
         {
        path: 'blog',
        loadComponent: () => import('./demo/others/blog/blog-page.component').then((c) => c.BlogPageComponent),
               canActivate: [AuthGuard] 

      }
        ,
         {
        path: 'blog/:id',
        loadComponent: () => import('./demo/others/blog/view/view').then((c) => c.View),
               canActivate: [AuthGuard] 

      },
         {
        path: 'category',
        loadComponent: () => import('./demo/others/category/category-page.component').then((c) => c.CategoryPageComponent),
       canActivate: [AuthGuard] 
      }
    ]
  },
  {
    path: '',
    component: GuestLayoutComponent,
    children: [
      {
        path: 'login',
        loadComponent: () => import('./demo/pages/authentication/auth-login/auth-login.component').then((c) => c.AuthLoginComponent)
      },
    //  {
    //     path: 'register',
    //     loadComponent: () => import('./demo/pages/authentication/auth-register/auth-register.component').then((c) => c.AuthRegisterComponent)
    //   }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
