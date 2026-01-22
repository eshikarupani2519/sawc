import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { NgoService } from '../../services/ngoService';
import { VolunteerServices } from '../../services/volunteerServices';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule,MatCardModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
   ngOnInit(){
this.getData();

  }
  constructor(private ngoService:NgoService,private volunteerService:VolunteerServices, private cdr:ChangeDetectorRef){}
  totalNgos!:number;
  totalVolunteers!:number;
  ngosRejected!:number;
  volunteersRejected!:number;
  ngosPending!:number;
  volunteersPending!:number;
 
  getData(){
  this.ngoService.loadNgos().subscribe( {
      next:(data:any)=>{
        // console.log(data);
    this.totalNgos = data.length;
    let ngosRej=data.filter((elem:any)=>elem.status==='rejected');
    this.ngosRejected=ngosRej.length;
    let ngosPend=data.filter((elem:any)=>elem.status==='pending');
    this.ngosPending=ngosPend.length;
    // console.log(this.totalNgos,this.ngosPending)
    this.cdr.detectChanges();
      },
      error:(err:any)=>{
        // console.log(err);
        alert("Cannot fill NGOs data")
      }
  });

  this.volunteerService.loadVolunteers().subscribe( {
      next:(data:any)=>{
        // console.log(data);
    this.totalVolunteers = data.length;
    let volRej=data.filter((elem:any)=>elem.status==='rejected');
    this.volunteersRejected=volRej.length;
    let volPend=data.filter((elem:any)=>elem.status==='pending');
    this.volunteersPending=volPend.length;
    this.cdr.detectChanges();
      },
      error:(err:any)=>{
        // console.log(err);
         alert("Cannot fill Volunteers data")
      }
  });
  this.cdr.detectChanges();
  }

}
