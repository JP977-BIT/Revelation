import { Injectable } from '@angular/core';
import { stringify } from 'querystring';

interface User {
  email: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private LOGGEDIN_USER = 'rev-user';

  constructor() {}

  //Save user to localStorage
  saveUser(user: any) {
    localStorage.setItem(this.LOGGEDIN_USER, JSON.stringify(user));
  }

  //Get user rom localStorage
  getUser() {
    const userString = localStorage.getItem(this.LOGGEDIN_USER);
    return userString ? JSON.parse(userString) : null;
  }

  //A quick helper, check if someone is already logged in
  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }
}
