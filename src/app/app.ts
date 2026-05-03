import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeManagementComponent } from './components/employee-management/employee-management.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EmployeeManagementComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularSignals');
}
