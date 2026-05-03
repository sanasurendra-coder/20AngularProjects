import { Role } from '../models/role.model';

export const ROLES: Role[] = [
  {
    name: 'Team Lead',
    responsibilities: [
      'Manage team',
      'Assign tasks',
      'Review performance'
    ]
  },
  {
    name: 'Team Member',
    responsibilities: [
      'Complete assigned tasks',
      'Report progress'
    ]
  }
];
