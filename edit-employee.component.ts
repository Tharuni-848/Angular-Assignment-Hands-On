import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-edit-employee',
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {
  employee: Employee = {
    id: 0,
    name: '',
    location: '',
    email: '',
    mobile: ''
  };
  locations: string[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    this.locations = this.employeeService.getLocations();
    this.getEmployee();
  }

  getEmployee(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.employeeService.getEmployee(id).subscribe(employee => {
      this.employee = employee;
    });
  }

  onUpdate(): void {
    this.employeeService.updateEmployee(this.employee).subscribe(() => {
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
