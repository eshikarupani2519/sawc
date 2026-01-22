import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Entity } from '../model/Entity';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class NgoService {
  constructor(private http:HttpClient){}
private apiUrl = environment.apiUrl+"/api";
 
  getNgoById(id:any){
    return this.http.get(`${this.apiUrl}/ngos/ngos/${id}`);
  }
  updateNgo(id:any,form:any){
    return this.http.put(`${this.apiUrl}/ngos/ngos/${id}`,form);
  }
  registerNgo(form:any){
    return this.http.post(`${this.apiUrl}/ngos/ngos`,form);
  }
  loadNgos(){
    return this.http.get(`${this.apiUrl}/ngos/ngos`);
  }
  deleteNgo( id: number){
    return this.http.delete<void>(`${this.apiUrl}/ngos/ngos/${id}`);
  }

  updateStatusOfNgo(id: any,status: 'approved' | 'rejected') {
    return this.http.patch<Entity>(`${this.apiUrl}/ngos/ngos/${id}/status`,
      { status }
    );
  }
}
