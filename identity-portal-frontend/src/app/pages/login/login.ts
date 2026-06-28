import {
  Component,
  inject
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  Router
} from '@angular/router';

import {
  HttpClient
} from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email: string = '';
  password: string = '';

  private http =
    inject(HttpClient);

  private router =
    inject(Router);

  login(): void {

    const data = {
      email: this.email,
      password: this.password
    };

    this.http.post(
      'http://localhost:5000/api/auth/login',
      data
    ).subscribe({

      next: (res: any) => {

        console.log(
          'Login Success',
          res
        );

        localStorage.setItem(
          'token',
          res.token
        );

        localStorage.setItem(
          'user',
          JSON.stringify(
            res.user
          )
        );

        localStorage.setItem(
          'role',
          res.user.role
        );

        this.router.navigate([
          '/dashboard'
        ]);
      },

      error: (err) => {

        console.log(
          err
        );

        alert(
          'Invalid Credentials'
        );
      }
    });
  }
}