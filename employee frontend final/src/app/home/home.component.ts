import { Component, OnInit } from '@angular/core';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common'; // ✅ Add this
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
  imports: [CommonModule, NgbCarouselModule] // ✅ Add CommonModule here
})
export class HomeComponent implements OnInit {
  adminName: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const adminData = localStorage.getItem('admin');
    if (adminData) {
      const admin = JSON.parse(adminData);
      this.adminName = admin.adminName;
    }
  }

  goToEmployeeList() {
    this.router.navigate(['/show-all-employees']);
  }

  logout(): void {
    localStorage.removeItem('admin');
    this.router.navigate(['/login']);
  }
}
