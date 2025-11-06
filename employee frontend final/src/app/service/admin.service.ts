import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Admin } from '../model/admin.model';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = 'http://localhost:8080/api/v1'; // Backend base URL

  // 🔹 Reactive login state
  private loggedIn = new BehaviorSubject<boolean>(false);
  private adminName = new BehaviorSubject<string>('');

  // 🔹 Observables for components to subscribe
  isLoggedIn$ = this.loggedIn.asObservable();
  username$ = this.adminName.asObservable();

  constructor(private http: HttpClient) {
    // 🟢 Initialize login state from localStorage if available
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      const parsedAdmin = JSON.parse(storedAdmin);
      this.loggedIn.next(true);
      this.adminName.next(parsedAdmin.adminName);
    }
  }

  // 🔐 LOGIN API + reactive state update
  login(admin: Admin): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, {
      adminEmail: admin.adminEmail,
      adminPassword: admin.adminPassword
    }).pipe(
      tap((response: any) => {
        // ✅ Save admin data and notify subscribers
        localStorage.setItem('admin', JSON.stringify(response));
        this.loggedIn.next(true);
        this.adminName.next(response.adminName);
      })
    );
  }

  // 📝 REGISTER API
  register(admin: Admin): Observable<Admin> {
    return this.http.post<Admin>(`${this.baseUrl}/register`, admin);
  }

  // 👥 Get all admins
  getAllAdmins(): Observable<Admin[]> {
    return this.http.get<Admin[]>(`${this.baseUrl}/admin`);
  }

  // 🚪 LOGOUT
  logout(): void {
    localStorage.removeItem('admin');
    this.loggedIn.next(false);
    this.adminName.next('');
  }

  // ✏️ UPDATE USERNAME (for Profile page)
  updateUsername(newName: string): void {
    const storedAdmin = localStorage.getItem('admin');
    if (storedAdmin) {
      const parsedAdmin = JSON.parse(storedAdmin);
      parsedAdmin.adminName = newName; // Update locally stored name
      localStorage.setItem('admin', JSON.stringify(parsedAdmin));
    }
    this.adminName.next(newName); // Notify all subscribers
  }
}
