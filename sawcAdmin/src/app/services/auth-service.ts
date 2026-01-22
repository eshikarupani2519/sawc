import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http:HttpClient){}
private apiUrl = environment.apiUrl+"/api";
  loginUser(form:any){
    return this.http.post(`${this.apiUrl}/admin/login`,form);
  }
  isLoggedIn(){
    if (typeof window !== 'undefined' && window.localStorage) {
    // console.log(localStorage.getItem('token')!==null)
    return localStorage.getItem('token')!==null;
  }
  return false
}
}
