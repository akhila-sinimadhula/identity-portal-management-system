# Identity Portal Management System

A full-stack Role-Based Access Control (RBAC) application built using Angular, Node.js, Express.js, MySQL, JWT Authentication, and bcrypt password hashing.

## Features

### Admin

* Login using JWT Authentication
* View all users
* Add new users
* Edit users
* Delete users
* View profile
* Update profile
* Logout

### Manager

* Login
* View all users
* View profile
* Update profile
* Logout
* Cannot add, edit, or delete users

### Employee

* Login
* View profile
* Update profile
* Logout
* Cannot access user management features

## Security Features

* JWT Authentication
* Role-Based Access Control
* Angular Route Guards
* Protected API Endpoints
* Password Hashing using bcrypt

## Tech Stack

### Frontend

* Angular
* TypeScript
* HTML
* CSS

### Backend

* Node.js
* Express.js

### Database

* MySQL

### Authentication

* JWT Authentication
* bcrypt Password Hashing

## Project Structure

identity_portal_management/

├── identity-portal-frontend/

├── identity-portal-backend/

└── README.md

## Installation

### Backend

```bash
cd identity-portal-backend
npm install
npm start
```

### Frontend

```bash
cd identity-portal-frontend
npm install
ng serve
```

## Default Roles

### Admin

Can manage users and profiles.

### Manager

Can view users and manage own profile.

### Employee

Can manage only own profile.

## Future Enhancements

* Search Users
* Pagination
* Profile Image Upload
* Forgot Password
* Change Password
* Dashboard Analytics
* Activity Logs

## Author

Sinimadhula B Akhila
