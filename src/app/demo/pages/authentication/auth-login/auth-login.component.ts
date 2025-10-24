/* eslint-disable @typescript-eslint/no-explicit-any */
// project import
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Api } from 'src/app/theme/shared/service/api.service';
import { Auth } from 'src/app/theme/shared/service/auth.service';

@Component({
  selector: 'app-auth-login',
  imports: [CommonModule, RouterModule,ReactiveFormsModule],
  templateUrl: './auth-login.component.html',
  styleUrl: './auth-login.component.scss'
})
export class AuthLoginComponent implements OnInit {
  // public method
  SignInOptions = [
    {
      image: 'assets/images/authentication/google.svg',
      name: 'Google'
    },
    {
      image: 'assets/images/authentication/twitter.svg',
      name: 'Twitter'
    },
    {
      image: 'assets/images/authentication/facebook.svg',
      name: 'Facebook'
    }
  ];

loginForm:FormGroup
 errorMessage = signal('');
   private apiService = inject(Api);
   private router = inject(Router);
   private fb = inject(FormBuilder);
   private authService = inject(Auth);
  constructor() {
   
  }

  ngOnInit(): void {
    this.initLoginForm();
    this.authService.updateLogin(false)
    localStorage.clear()
  }

initLoginForm() {
    this.loginForm = this.fb.group({
      email: ['',Validators.required],
      password: ['',Validators.required]
    });
  }

 onLogin(){
 console.log(this.loginForm.value);
 this.apiService.login(this.loginForm.value).subscribe((response:any)=>{
      console.log(response);
      this.errorMessage.set('');
      this.authService.setToken(response.token);
      this.authService.updateLogin(true);
      const objectAsString = JSON.stringify(response.user);
      localStorage.setItem('user',objectAsString);

      this.router.navigate(['/blog']);
    }, error=>{
      this.errorMessage.set(error.error.message);
      console.log('Login error:', this.errorMessage());
      console.error('Login error:', error.error.message);
    });
}
}
