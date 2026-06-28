import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './edit-profile.html'
})
export class EditProfile implements OnInit {

  id = 0;
  name = '';
  email = '';
  role = '';

  private apiUrl = 'http://localhost:5000/api/auth/profile';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    const user = localStorage.getItem('user');

    if (user) {
      const data = JSON.parse(user);

      this.id = data.id;
      this.name = data.name;
      this.email = data.email;
      this.role = data.role;
    }
  }

  updateProfile() {

    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });

    const body = {
      name: this.name,
      email: this.email
    };

    this.http.put(
      this.apiUrl,
      body,
      { headers }
    ).subscribe({
      next: (res: any) => {

        const updatedUser = {
          id: this.id,
          name: this.name,
          email: this.email,
          role: this.role
        };

        localStorage.setItem(
          'user',
          JSON.stringify(updatedUser)
        );

        alert('Profile Updated');

        this.router.navigate(['/profile']);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}