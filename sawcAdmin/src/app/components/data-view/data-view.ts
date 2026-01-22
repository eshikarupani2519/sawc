import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgoService } from '../../services/ngoService';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { VolunteerServices } from '../../services/volunteerServices';

@Component({
  selector: 'app-data-view',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatChipsModule,
    MatDividerModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './data-view.html',
  styleUrl: './data-view.scss',
})
export class DataView implements OnInit {

  entity!:  any;
  type!: 'ngos' | 'volunteers';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private ngoService: NgoService,
    private volunteerService:VolunteerServices,
    private cdr:ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.type = this.route.snapshot.url[0].path as 'ngos' | 'volunteers';
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if(this.type==='ngos'){
    this.ngoService.getNgoById( id).subscribe({
      next: (data: any) => {
        this.loading = false;
        this.entity = data;
        
        // console.log(this.entity);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  else{
    this.volunteerService.getVolunteerById( id).subscribe({
      next: (data: any) => {
        this.loading = false;
        this.entity = data;
        
        // console.log(this.entity);
        this.cdr.detectChanges();
      },
      error: () => {
        this.loading = false;
      }
    });
  }
  }
}
