import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Users } from './pages/users/users';
import { AddUser } from './pages/add-user/add-user';
import { EditUser } from './pages/edit-user/edit-user';
import { Profile } from './pages/profile/profile';
import { EditProfile } from './pages/edit-profile/edit-profile';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard]
  },

  {
    path: 'profile',
    component: Profile,
    canActivate: [authGuard]
  },

  {
    path: 'edit-profile',
    component: EditProfile,
    canActivate: [authGuard]
  },

  {
    path: 'users',
    component: Users,
    canActivate: [authGuard]
  },

  {
    path: 'add-user',
    component: AddUser,
    canActivate: [authGuard]
  },

  {
    path: 'edit-user/:id',
    component: EditUser,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];