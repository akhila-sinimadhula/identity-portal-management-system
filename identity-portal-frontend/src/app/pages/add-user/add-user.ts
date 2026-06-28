import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css'
})
export class AddUser {

  user = {
    name: '',
    email: '',
    password: '',
    role: 'Employee'
  };

  constructor(
    private userService: UserService,
    private router: Router
  ) {}

  saveUser(): void {

    console.log('Save button clicked');
    console.log(this.user);

    this.userService.addUser(this.user).subscribe({

      next: (res: any) => {
        console.log('User created', res);

        alert('User Added Successfully');

        this.router.navigate(['/users']);
      },

      error: (err: any) => {
        console.log('Add User Error', err);
      }
    });
  }
}