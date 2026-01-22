import { Component, ViewChild, OnInit, signal, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { NgoService } from '../../services/ngoService';
import { Entity } from '../../model/Entity';
import { VolunteerServices } from '../../services/volunteerServices';


@Component({
  selector: 'app-list',
  imports: [CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatFormFieldModule],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})

export class List implements OnInit, AfterViewInit {
  displayedColumns = ['id', 'name', 'location', 'status', 'actions'];
  dataSource = new MatTableDataSource<Entity>();
  type: any;
  entityType = signal<'ngos' | 'volunteers'>('ngos');

  @ViewChild(MatPaginator) set paginator(mp: MatPaginator) {
    if (mp) {
      this.dataSource.paginator = mp;
      this.cdr.detectChanges();
    }
  }

  constructor(private activatedRoute: ActivatedRoute, private router: Router, private cdr: ChangeDetectorRef, private ngoService: NgoService,private volunteerService:VolunteerServices) {this.router.routeReuseStrategy.shouldReuseRoute = () => false; }

  ngOnInit() {
    this.type = this.activatedRoute.snapshot.paramMap.get('type');
    this.entityType.set(
      this.type === 'volunteers' ? 'volunteers' : 'ngos'
    );
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.loadData();
    this.cdr.detectChanges();
  }

  loadData() {
    if(this.type==='ngos'){
    this.ngoService.loadNgos().subscribe({
      next: (data: any) => {
        // console.log(data);
        this.dataSource.data = data;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        // console.log(err);
        alert("Cannot load NGOs");
      }
    });
  }
  else{
        this.volunteerService.loadVolunteers().subscribe({
      next: (data: any) => {
        // console.log(data);
        this.dataSource.data = data;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        // console.log(err);
         alert("Cannot load Volunteers");
      }
    });
  }

  }
  applyFilter(event: Event) {
    this.dataSource.filter =
      (event.target as HTMLInputElement).value.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
  view(id: number) {
    // console.log("view id" + id)
    this.router.navigate(['admin/' + this.type + '/' + id]);
  }
  edit(id: number): void {

    if (this.type == 'ngos')
      this.router.navigate(['admin/ngo-form/' + id]);
    else
      this.router.navigate(['admin/volunteer-form/' + id]);
  }
  delete(id: number): void {
    if (!confirm(`Delete row ${id}?`)) return;
    if(this.type==='ngos'){
    this.ngoService.deleteNgo( id)
      .subscribe({
        next: () => {
          this.dataSource.data = this.dataSource.data.filter(
            item => item.id !== id
          );
          this.cdr.detectChanges();
        },
        error: (err:any) => {
          // console.error('Delete failed', err);
          alert('Delete failed. Try again.');
        }
      });
    }
    else{
      this.volunteerService.deleteVolunteer( id)
      .subscribe({
        next: () => {
          this.dataSource.data = this.dataSource.data.filter(
            item => item.id !== id
          );
          this.cdr.detectChanges();
        },
        error: (err:any) => {
          // console.error('Delete failed', err);
          alert('Delete failed. Try again.');
        }
      });
    }
  }

  approve(row: Entity): void {
    // console.log("approve :", row)
    this.changeStatus(row, 'approved');
    this.cdr.detectChanges();
  }

  reject(row: Entity): void {
    this.changeStatus(row, 'rejected');
    this.cdr.detectChanges();
  }

  changeStatus(row: Entity, status: 'approved' | 'rejected') {
    if(this.type==='ngos'){
    this.ngoService.updateStatusOfNgo( row.id, status).subscribe({
      next: (updated:any) => {
        const index = this.dataSource.data.findIndex(
          item => item.id === updated.id
        );

        if (index !== -1) {
          this.dataSource.data[index] = updated;
          this.dataSource._updateChangeSubscription();

        }
        alert(status + " successfully");
        this.cdr.detectChanges();
      },
      error: () => {
        alert('Status update failed');
      }
    });
  }
  else{
        this.volunteerService.updateStatusOfVolunteer( row.id, status).subscribe({
      next: (updated:any) => {
        const index = this.dataSource.data.findIndex(
          item => item.id === updated.id
        );

        if (index !== -1) {
          this.dataSource.data[index] = updated;
          this.dataSource._updateChangeSubscription();

        }
        alert(status + " successfully");
        this.cdr.detectChanges();
      },
      error: () => {
        alert('Status update failed');
      }
    });
  }
  }

  getExportData() {
    return this.dataSource.filteredData.map((row: any) => ({
      ID: row.id,
      Name: `${row.title ?? ''} ${row.firstName ?? ''} ${row.lastName ?? ''}`.trim(),
      Location: [row.city, row.state, row.country].filter(Boolean).join(', '),
      Status: row.status
    }));
  }

  copyToClipboard() {
    const text = this.getExportData()
      .map(r => `${r.ID}\t${r.Name}\t${r.Location}\t${r.Status}`)
      .join('\n');

    navigator.clipboard.writeText(text);
    alert('Copied to clipboard');
  }

  exportCSV() {
    const worksheet = XLSX.utils.json_to_sheet(this.getExportData());
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.type}-list.csv`;
    link.click();

    alert(`${this.type}-list.csv exported`);
  }

  exportExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.getExportData());
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');

    XLSX.writeFile(workbook, `${this.type}-list.xlsx`);
    alert(`${this.type}-list.xlsx exported`);
  }

  exportPDF() {
    const doc = new jsPDF();

    autoTable(doc, {
      head: [['ID', 'Name', 'Location', 'Status']],
      body: this.getExportData().map(r => [
        r.ID ?? '',
        r.Name ?? '',
        r.Location ?? '',
        r.Status ?? ''
      ])
    });

    doc.save(`${this.type}-list.pdf`);
    alert(`${this.type}-list.pdf exported`);
  }

  printTable() {
    const printContent = `
    <table border="1" cellpadding="6" cellspacing="0">
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Location</th>
        <th>Status</th>
      </tr>
      ${this.getExportData().map(r => `
        <tr>
          <td>${r.ID}</td>
          <td>${r.Name}</td>
          <td>${r.Location}</td>
          <td>${r.Status}</td>
        </tr>
      `).join('')}
    </table>
  `;

    const win = window.open('', '', 'height=600,width=800');
    win!.document.write(printContent);
    win!.document.close();
    win!.print();

    alert(`${this.type}-list table printed`);
  }

  routeToPage(page: string) {
    if (this.type === 'ngos' && page === 'form')
      this.router.navigate(["/admin/ngo-" + page]);
    else if (this.type === 'volunteers' && page === 'form')
      this.router.navigate(["/admin/volunteer-" + page]);
    else this.router.navigate([page]);
    this.cdr.detectChanges();
  }
}
