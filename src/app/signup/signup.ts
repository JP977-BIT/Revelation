import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-signup',
  imports: [RouterLink, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  nameSignup: string = '';
  emailSignup: string = '';
  passwordSignup: string = '';
  confirmPasswordSignup = '';

  // Constructors
  constructor(
    private snackBar: MatSnackBar,
    private router: Router,
    private authService: AuthService
  ) {}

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

  // Helper function to handle trimming and empty checks
  private isEmpty(value: string | null | undefined): boolean {
    return !value || value.trim() === '';
  }

  signUpValidation() {
    let hasError = false;

    //Check if all fields are empty

    if (
      this.isEmpty(this.nameSignup) &&
      this.isEmpty(this.emailSignup) &&
      this.isEmpty(this.passwordSignup) &&
      this.isEmpty(this.confirmPasswordSignup)
    ) {
      this.showError('Please fill in all fields');
      return;
    }

    //Check individual fields

    if (this.isEmpty(this.nameSignup)) {
      this.showError('Please enter your name.');
      hasError = true;
      return;
    }

    if (this.isEmpty(this.emailSignup)) {
      this.showError('Please enter your email');
      hasError = true;
      return;
    }

    if (this.isEmpty(this.passwordSignup)) {
      this.showError('Please enter a password');
      return;
    }

    if (this.isEmpty(this.confirmPasswordSignup)) {
      this.showError('Please re-enter your password');
      return;
    }

    //Password Validation

    if (this.passwordSignup !== this.confirmPasswordSignup) {
      this.showError('Passwords does not match with each other');
      return;
    }

    //Save the user to localStorage using the authService
    this.authService.saveUser({
      name: this.nameSignup,
      email: this.emailSignup,
      password: this.passwordSignup,
    });

    this.showSuccess('Sign up successful, please log in.');

    this.router.navigate(['/login']);
  }
}
