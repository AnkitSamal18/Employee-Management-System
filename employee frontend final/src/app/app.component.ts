import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AdminService } from './service/admin.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  isLoggedIn = false;
  username = '';
  showNavbar = true;
  isSidebarVisible = false;

  constructor(private router: Router, private adminService: AdminService) {}

  ngOnInit(): void {
    // Subscribe to login and username observables
    this.adminService.isLoggedIn$.subscribe(status => this.isLoggedIn = status);
    this.adminService.username$.subscribe(name => this.username = name);

    // Hide navbar on login/register pages
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.showNavbar = !event.url.includes('/login') && !event.url.includes('/register');
      }
    });
  }

  logout(): void {
    this.adminService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  toggleSidebar(): void {
    this.isSidebarVisible = !this.isSidebarVisible;
  }
}
