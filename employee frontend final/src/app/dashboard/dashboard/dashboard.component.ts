import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  username: string | null = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const admin = localStorage.getItem('admin');
    if (!admin) {
      this.router.navigate(['/login']);
    } else {
      this.username = JSON.parse(admin).adminName;
    }

    // 🔒 Prevent going back after login
    history.pushState(null, '', location.href);
    window.onpopstate = () => {
      history.go(1);
    };
  }

  // ✅ Logout Function
  onLogout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  // 🔗 Navigate from carousel
  navigateTo(route: string): void {
    this.router.navigate([route]);
  }
}
