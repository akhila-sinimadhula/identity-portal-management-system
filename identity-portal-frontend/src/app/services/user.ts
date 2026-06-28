import { Injectable, inject } from '@angular/core';
import {
  HttpClient,
  HttpHeaders
} from '@angular/common/http';

import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5000/api/users';

  private getAuthHeaders() {
    const token = localStorage.getItem('token');

    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }

  // GET USERS
  getUsers() {
    return this.http.get<User[]>(
      this.apiUrl,
      this.getAuthHeaders()
    );
  }

  // ADD USER
  addUser(user: User) {
    return this.http.post(
      this.apiUrl,
      user,
      this.getAuthHeaders()
    );
  }

  // UPDATE USER
  updateUser(id: number, user: User) {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      user,
      this.getAuthHeaders()
    );
  }

  // DELETE USER
  deleteUser(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`,
      this.getAuthHeaders()
    );
  }
}