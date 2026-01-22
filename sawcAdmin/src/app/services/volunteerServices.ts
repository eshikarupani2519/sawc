import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Volunteer } from '../model/Volunteer';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class VolunteerServices {
  constructor(private http:HttpClient){}
private apiUrl = environment.apiUrl+"/api";
   deleteVolunteer( id: number){
    return this.http.delete<void>(`${this.apiUrl}/volunteer/volunteer/${id}`);
  }
  loadVolunteers(){
    return this.http.get(`${this.apiUrl}/volunteers/volunteers`);
  }
   getVolunteerById(id:any){
      return this.http.get<Volunteer>(`${this.apiUrl}/volunteers/volunteers/${id}`);
    }
    updateVolunteer(id:any,form:any){
      return this.http.put(`${this.apiUrl}/volunteers/volunteers/${id}`,form);
    }
    registerVolunteer(form:any){
      return this.http.post(`${this.apiUrl}/volunteers/volunteers`,form);
    }
    updateStatusOfVolunteer(id: any,status: 'approved' | 'rejected') {
        return this.http.patch<Volunteer>(`${this.apiUrl}/volunteers/volunteers/${id}/status`,
          { status }
        );
      }
}
