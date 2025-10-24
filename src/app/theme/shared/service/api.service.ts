/* eslint-disable @typescript-eslint/no-explicit-any */

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Auth } from './auth.service';

@Injectable({
  providedIn: 'root',

})
export class Api {
 private http = inject(HttpClient);
 private router = inject(Router);
 private authService = inject(Auth);
 //   private apiUrl = "http://localhost:5000/api";
 private apiUrl = "http://13.204.82.12/api";
   

      headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'token': this.authService.getToken() || ''
  });

    headersFormData = new HttpHeaders({
    'token': this.authService.getToken() || ''
  });
  constructor() {

  console.log(this.authService.isToken())
  }

    login(data:any): Observable<any> {
    return this.http.post(`${this.apiUrl}/users/login`, data);
  }

  addCategory(data:any): Observable<any> {
    return this.http.post(`${this.apiUrl}/category`, data);
  }
  getCategories(): Observable<any> {
    return this.http.get(`${this.apiUrl}/category/all`);
  }

  deleteCategory(id:any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/category/${id}`);
  }
  onEditCategory(id:any, data:any): Observable<any> {
    return this.http.put(`${this.apiUrl}/category/id/${id}`, data);
  }

  getAllSubcategory(id:any){
        return this.http.get(`${this.apiUrl}/category/subcat/all/` + id,);
  }

  getAllSubCategory(id:any)  :Observable<any>{
    return this.http.get(`${this.apiUrl}` + '/category/id/' + id);
  }

  getAllCategoryandSubCategoryOfCurrentBlog(id:any): Observable<any> {
    return this.http.get(`${this.apiUrl}/category/idupward/` + id, {headers: this.headers});
  }
  addBlog(data:any): Observable<any> {
    return this.http.post(`${this.apiUrl}/blog`, data, {headers: this.headers})
  }

 updateBlog(id:any,data:any): Observable<any> {
    return this.http.put(`${this.apiUrl}/blog/update/`+id, data, {headers: this.headers})
  }
  getAllBlog(): Observable<any> {
    return this.http.get(`${this.apiUrl}/blog`, {headers: this.headers})
  }
  getBlogById(id:any): Observable<any> {
    return this.http.get(`${this.apiUrl}/blog/id/${id}`, {headers: this.headers})
  }
  deleteBlog(id:any): Observable<any> {
    return this.http.delete(`${this.apiUrl}/blog/` + id, {headers: this.headers})
  }

presignedUrl(fileName:any,fileType:any ){
    return this.http.post(`${this.apiUrl}/blog/generate-presigned-url`, { fileName,fileType,})
}
deleteImage(data:any): Observable<any> {
    return this.http.put(`${this.apiUrl}/blog/deleteImage`, data,{headers: this.headers})
}

}


