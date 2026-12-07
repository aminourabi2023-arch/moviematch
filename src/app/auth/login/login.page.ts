
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [IonContent, ReactiveFormsModule, RouterLink],
})
export class LoginPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    rememberMe: [false],
  });

  attempted = false;
  showPassword = false;
  isSubmitting = false;
  errorMessage = '';

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  async onSubmit(): Promise<void> {
    this.attempted = true;
    this.errorMessage = '';

    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;

    try {
      const formData = this.loginForm.getRawValue();

      await this.authService.login(
        formData.email,
        formData.password,
        formData.rememberMe,
      );

      await this.router.navigateByUrl('/home');
    } catch (error: unknown) {
      console.error('Login error:', error);

      const loginError = error as {
        code?: string;
        message?: string;
      };

      switch (loginError.message) {
        case 'ACCOUNT_DISABLED':
          this.errorMessage =
            'Your account has been deactivated. Please contact support.';
          break;

        case 'PROFILE_NOT_FOUND':
          this.errorMessage =
            'Your user profile could not be found. Please contact support.';
          break;

        default:
          switch (loginError.code) {
            case 'auth/invalid-credential':
            case 'auth/wrong-password':
            case 'auth/user-not-found':
              this.errorMessage =
                'Incorrect email address or password.';
              break;

            case 'auth/invalid-email':
              this.errorMessage = 'Please enter a valid email address.';
              break;

            case 'auth/user-disabled':
              this.errorMessage =
                'This account has been disabled. Please contact support.';
              break;

            case 'auth/too-many-requests':
              this.errorMessage =
                'Too many attempts. Please try again later.';
              break;

            case 'auth/network-request-failed':
              this.errorMessage =
                'Network error. Please check your internet connection.';
              break;

            case 'permission-denied':
              this.errorMessage =
                'Unable to access your profile. Please check your account permissions.';
              break;

            default:
              this.errorMessage =
                'Login failed. Please check your details and try again.';
          }
      }
    } finally {
      this.isSubmitting = false;
    }
  }
}
