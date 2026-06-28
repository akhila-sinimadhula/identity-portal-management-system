import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard {

  role: string = '';
  user: any = {};

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {

    const userData = localStorage.getItem('user');

    if (userData) {
      this.user = JSON.parse(userData);
      this.role = this.user.role;
    }

    console.log('Dashboard User:', this.user);
    console.log('Dashboard Role:', this.role);
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  goToUsers(): void {
    this.router.navigate(['/users']);
  }

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}