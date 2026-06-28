import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  isAdmin() {
    return this.getRole() === 'Admin';
  }

  isManager() {
    return this.getRole() === 'Manager';
  }

  isEmployee() {
    return this.getRole() === 'Employee';
  }
}