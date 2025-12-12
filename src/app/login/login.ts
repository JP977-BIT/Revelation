import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  //Class variables
  email: string = '';
  password: string = '';

  // Snackbar configuration
  constructor(private snackBar: MatSnackBar, private authService: AuthService) {}

  showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['error-snackbar'],
    });
  }

  showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['success-snackbar'],
    });
  }

  //Login function
  loginValidation() {
    /* if (this.email === '' || this.password === '') {
      this.showError('Please fill in all fields');
    } */

    //Get stored user
    const storedUser = this.authService.getUser();

    //Check if user exists
    if (!storedUser) {
      this.showError('No user found. Please sign up first');
      return;
    }

    //Email Validation
    if (storedUser.email !== this.email) {
      this.showError('Incorrect Email address');
      return;
    }

    //Password Validation
    if (storedUser.password !== this.password) {
      this.showError('Incorrect Password');
      return;
    }

    this.showSuccess('User siccessfully logged in');
  }
}
