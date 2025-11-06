import { Component, OnInit } from '@angular/core';
import { AdminService } from '../service/admin.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  username = '';
  editableUsername = '';
  email = 'admin@emsportal.com';
  role = 'Administrator';
  joinDate = 'March 10, 2024';

  isEditingName = false;
  router: any;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.adminService.username$.subscribe(name => {
      this.username = name || 'Admin';
      this.editableUsername = this.username;
    });
  }

  toggleEditName(): void {
    if (this.isEditingName) {
      this.saveName();
    } else {
      this.isEditingName = true;
    }
  }

  
  logout(): void {
    this.adminService.logout();
    this.router.navigate(['/login']);
  }

saveName(): void {
  if (this.editableUsername.trim()) {
    this.username = this.editableUsername.trim();
    this.adminService.updateUsername(this.username); // ✅ correct way
  }
  this.isEditingName = false;
}

}
