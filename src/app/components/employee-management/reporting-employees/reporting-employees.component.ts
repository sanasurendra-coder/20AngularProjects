import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reporting-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reporting-employees.component.html',
  styleUrls: ['./reporting-employees.component.css']
})
export class ReportingEmployeesComponent {
  public selectedEmployee = input.required<string>();
  public employees = input.required<string[]>();
  public selectedRole = input.required<string>();

  public title = computed(() => {
    return this.selectedRole() === 'Team Lead' ? 'Reporting Employees' : 'Working With';
  });

  public reportingEmployees = computed(() => {
    return this.employees().filter(e => e !== this.selectedEmployee());
  });
}
