import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ROLES } from '../../constants/roles';
import { Role } from '../../models/role.model';
import { RoleResponsibilitiesComponent } from './role-responsibilities/role-responsibilities.component';
import { ReportingEmployeesComponent } from './reporting-employees/reporting-employees.component';

@Component({
  selector: 'app-employee-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RoleResponsibilitiesComponent, ReportingEmployeesComponent],
  templateUrl: './employee-management.component.html',
  styleUrls: ['./employee-management.component.css']
})
export class EmployeeManagementComponent {
  employees = ['John', 'Tina', 'Max'];
  roles: Role[] = ROLES;
  selectedEmployee = signal(this.employees[0]);
  selectedRole = signal(this.roles[0].name);
}
