import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, MatToolbarModule, MatButtonModule,MatIcon],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  constructor(private router:Router){}
  isMenuOpen = false;

toggleMenu() {
  this.isMenuOpen = !this.isMenuOpen;
}

logout() {
    // console.log('Logout');
    localStorage.removeItem('token');
    this.router.navigate(['admin/login']);

  }
  routeToPage(page:string){
    // console.log("routing to page ",page);
    if(page==='ngos' || page==='volunteers')
    this.router.navigate(['admin/list/',page]);
    else this.router.navigate(['admin/',page]);
    
  }
}
