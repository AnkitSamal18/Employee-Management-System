import { Component } from '@angular/core';
import { AdminService } from '../service/admin.service';
import { Admin } from '../model/admin.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  loginData: Admin = { adminEmail: '', adminPassword: '' };
  registerData: Admin = { adminName: '', adminEmail: '', adminPassword: '' };
  message = '';
  messageClass = '';

  constructor(private adminService: AdminService, private router: Router) {}

  // 🔐 LOGIN
  onLogin(): void {
    this.adminService.login(this.loginData).subscribe({
      next: (response) => {
        this.message = '✅ Login successful!';
        this.messageClass = 'alert-success';
        console.log('Login Response:', response);

        // 🚀 Redirect to dashboard (AdminService already saves and notifies)
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        this.message = 'Invalid email or password.';
        this.messageClass = 'alert-danger';
        console.error('Login Error:', error);
      }
    });
  }

  // 📝 REGISTER
  onRegister(): void {
    this.adminService.register(this.registerData).subscribe({
      next: (response) => {
        this.message = 'Registration successful! You can now log in.';
        this.messageClass = 'alert-success';
        console.log('Register Response:', response);
      },
      error: (error) => {
        this.message = 'Registration failed.';
        this.messageClass = 'alert-danger';
        console.error('Register Error:', error);
      }
    });
  }
}
