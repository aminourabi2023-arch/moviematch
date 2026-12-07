
import { Component, ChangeDetectorRef, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  imports: [IonContent, ReactiveFormsModule, RouterLink],
})
export class ForgotPasswordPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);

  resetForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  attempted = false;
  submitted = false;
  isSubmitting = false;
  errorMessage = '';

  async onSubmit(): Promise<void> {
    this.attempted = true;
    this.submitted = false;
    this.errorMessage = '';

    this.resetForm.markAllAsTouched();

    if (this.resetForm.invalid || this.isSubmitting) {
      return;
    }

    this.isSubmitting = true;
    this.cdr.detectChanges();

    try {
      await this.authService.sendPasswordReset(
        this.resetForm.controls.email.value,
      );

      this.submitted = true;
    } catch (error: unknown) {
      console.error('Password reset error:', error);

      const firebaseError = error as { code?: string };

      switch (firebaseError.code) {
        case 'auth/invalid-email':
          this.errorMessage = 'Please enter a valid email address.';
          break;

        case 'auth/too-many-requests':
          this.errorMessage =
            'Too many attempts. Please try again later.';
          break;

        case 'auth/network-request-failed':
          this.errorMessage =
            'Network error. Please check your internet connection.';
          break;

        default:
          this.errorMessage =
            'Unable to send reset instructions. Please try again.';
      }
    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }
}
