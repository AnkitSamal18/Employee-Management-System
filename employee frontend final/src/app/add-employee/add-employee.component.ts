import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent {
  employee: Employee = new Employee();

  constructor(private employeeService: EmployeeService, private router: Router) {}

  saveEmployee(): void {
    this.employeeService.addEmployee(this.employee).subscribe({
      next: (data) => {
        console.log('Employee added:', data);
        this.goToEmployeeList();
      },
      error: (err) => console.error('Error adding employee:', err)
    });
  }

  onSubmit(): void {
    console.log(this.employee);
    this.saveEmployee();
  }

  goToEmployeeList(): void {
    this.router.navigate(['/show-all-employees']);
  }
}
