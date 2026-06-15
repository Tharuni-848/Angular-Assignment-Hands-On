import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {
  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];
  filterText: string = '';

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.getEmployees();
  }

  getEmployees(): void {
    this.employeeService.getEmployees().subscribe(employees => {
      this.employees = employees.sort((a, b) => a.id - b.id);
      this.filteredEmployees = [...this.employees];
    });
  }

  onFilterChange(): void {
    if (this.filterText.trim() === '') {
      this.filteredEmployees = [...this.employees];
    } else {
      const filterChar = this.filterText.charAt(0).toLowerCase();
      this.filteredEmployees = this.employees.filter(emp =>
        emp.name.charAt(0).toLowerCase() === filterChar
      );
    }
  }

  deleteEmployee(id: number, linkText: string): void {
    this.employeeService.deleteEmployee(id).subscribe(() => {
      this.getEmployees();
    });
  }

  getEmployeeCount(): number {
    return this.filteredEmployees.length;
  }
}
