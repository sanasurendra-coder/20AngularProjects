import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ROLES } from '../../../constants/roles';
import { Role } from '../../../models/role.model';

@Component({
  selector: 'app-role-responsibilities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './role-responsibilities.component.html',
  styleUrls: ['./role-responsibilities.component.css']
})
export class RoleResponsibilitiesComponent {
  public selectedRole = input.required<string>();
  private roles: Role[] = ROLES;

  public responsibilities = computed(() => {
    const role = this.roles.find(r => r.name === this.selectedRole());
    return role ? role.responsibilities : [];
  });
}
