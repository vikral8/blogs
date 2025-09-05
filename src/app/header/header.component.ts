import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { BlogComponent } from '../blog/blog.component';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  isSticky: boolean = false;
  isMobileMenuOpen: boolean = false;

  isLoggedIn = false;
  loggedInUser: any = null;

  constructor(private router: Router, private eRef: ElementRef) { }
  ngOnInit(): void {
    this.checkLoginStatus();
    window.addEventListener('userLoggedIn', () => {
      this.checkLoginStatus();
    });
  }

  @HostListener('window:scroll', ['$event'])
  checkScroll() {
    this.isSticky = window.pageYOffset > 50;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
  }

   @HostListener('document:click', ['$event'])
  async clickOutside(event: Event) {
    if (this.isMobileMenuOpen && !this.eRef.nativeElement.contains(event.target)) {
      this.isMobileMenuOpen = false;

    }
  }

  checkLoginStatus() {
    const userData = localStorage.getItem('loggedInUser');
    if (userData) {
      this.loggedInUser = JSON.parse(userData);
      this.isLoggedIn = true;
    } else {
      this.isLoggedIn = false;
    }
  }

  logout() {
    localStorage.removeItem('loggedInUser');
    this.isLoggedIn = false;
    this.loggedInUser = null;
    this.router.navigate(['/login']);
  }
}
