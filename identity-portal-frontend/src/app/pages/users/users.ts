import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

import { UserService } from '../../services/user';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users {

  users: any[] = [];

  role: string = '';
  isAdmin: boolean = false;

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {

    const userData = localStorage.getItem('user');

    if (userData) {
      const user = JSON.parse(userData);

      this.role = user.role;
      this.isAdmin = user.role === 'Admin';
    }

    console.log('ROLE:', this.role);

    this.loadUsers();
  }

  loadUsers(): void {

    this.userService.getUsers().subscribe({
      next: (res: any) => {

        this.users = res;

        console.log('Users loaded:', this.users);
      },

      error: (err: any) => {
        console.log('Load Users Error:', err);
      }
    });
  }

  editUser(user: any): void {

    if (!this.isAdmin) {
      return;
    }

    localStorage.setItem(
      'selectedUser',
      JSON.stringify(user)
    );

    this.router.navigate([
      '/edit-user',
      user.id
    ]);
  }
deleteUser(id: number): void {

  console.log('DELETE BUTTON CLICKED');
  console.log('Deleting user id:', id);

  if (!this.isAdmin) {
    return;
  }

  this.userService.deleteUser(id).subscribe({

    next: (res: any) => {

      console.log('User deleted successfully', res);

      alert('User deleted successfully');

      this.loadUsers();
    },

    error: (err: any) => {

      console.log('Delete failed', err);

      alert('Failed to delete user');
    }
  });
}
}