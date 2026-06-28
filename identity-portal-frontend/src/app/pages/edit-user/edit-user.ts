import {
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  FormsModule
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { UserService } from '../../services/user';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './edit-user.html'
})
export class EditUser implements OnInit {

  id = 0;

  name = '';
  email = '';
  role = '';

  private route =
    inject(ActivatedRoute);

  private router =
    inject(Router);

  private userService =
    inject(UserService);

  ngOnInit() {

    this.id =
      Number(
        this.route.snapshot.paramMap.get(
          'id'
        )
      );

      const user =
        JSON.parse(
          localStorage.getItem(
            'selectedUser'
          ) || '{}'
        );

      this.name = user.name;
      this.email = user.email;
      this.role = user.role;
  }

  updateUser() {

    const user = {
      name: this.name,
      email: this.email,
      role: this.role
    };

    this.userService
      .updateUser(
        this.id,
        user
      )
      .subscribe({
        next: () => {

          alert(
            'User Updated'
          );

          this.router.navigate(
            ['/users']
          );
        }
      });
  }
}