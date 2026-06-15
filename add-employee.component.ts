import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.component.html',
  styleUrls: ['./add-employee.component.css']
})
export class AddEmployeeComponent implements OnInit {
  employee: Employee = {
    id: 0,
    name: '',
    location: '',
    email: '',
    mobile: ''
  };
  locations: string[] = [];

  constructor(
    private employeeService: EmployeeService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.locations = this.employeeService.getLocations();
  }

  onSubmit(): void {
    // Create a new employee object without the id field so the API auto-generates it
    const { id, ...newEmployee } = this.employee;
    this.employeeService.addEmployee(newEmployee as Employee).subscribe(() => {
      this.router.navigate(['/employees']);
    });
  }

  isFormValid(): boolean {
    return this.isNameValid() &&
           this.isLocationValid() &&
           this.isEmailValid() &&
           this.isMobileValid();
  }

  isNameValid(): boolean {
    const nameRegex = /^[A-Za-z]+$/;
    return this.employee.name.length >= 3 &&
           this.employee.name.length <= 30 &&
           nameRegex.test(this.employee.name);
  }

  isLocationValid(): boolean {
    return this.employee.location.length >= 3 &&
           this.employee.location.length <= 30;
  }

  isEmailValid(): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.employee.email) &&
           this.employee.email.length <= 30;
  }

  isMobileValid(): boolean {
    const mobileRegex = /^\d{10}$/;
    return mobileRegex.test(this.employee.mobile);
  }
}
