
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
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonContent, ReactiveFormsModule, RouterLink],
})
export class RegisterPage {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  registerForm = this.formBuilder.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]+$/),
        Validators.min(1),
        Validators.max(120),
      ],
    ],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  selectedPhoto: File | null = null;
  photoPreview: string | null = null;

  attempted = false;
  isSubmitting = false;
  errorMessage = '';

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.errorMessage = '';

    if (!file) {
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

    if (!allowedTypes.includes(file.type)) {
      this.selectedPhoto = null;
      this.photoPreview = null;
      input.value = '';
      this.errorMessage = 'Please select a JPG, PNG or WebP image.';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.selectedPhoto = null;
      this.photoPreview = null;
      input.value = '';
      this.errorMessage = 'Profile photo must not exceed 5 MB.';
      return;
    }

    this.selectedPhoto = file;

    const reader = new FileReader();

    reader.onload = () => {
      this.photoPreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  async onSubmit(): Promise<void> {
    this.attempted = true;
    this.errorMessage = '';

    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid || !this.selectedPhoto) {
      return;
    }

    this.isSubmitting = true;

    try {
      const formData = this.registerForm.getRawValue();

      await this.authService.register({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        age: Number(formData.age),
        email: formData.email.trim(),
        password: formData.password,
        photo: this.selectedPhoto,
      });

      await this.router.navigateByUrl('/home');
    } catch (error: unknown) {
      console.error('Registration error:', error);

      const firebaseError = error as {
        code?: string;
        message?: string;
      };

      switch (firebaseError.code) {
        case 'auth/email-already-in-use':
          this.errorMessage = 'This email address is already registered.';
          break;

        case 'auth/invalid-email':
          this.errorMessage = 'Please enter a valid email address.';
          break;

        case 'auth/weak-password':
          this.errorMessage = 'Password must contain at least 6 characters.';
          break;

        case 'auth/network-request-failed':
          this.errorMessage = 'Network error. Please check your connection.';
          break;

        case 'permission-denied':
          this.errorMessage =
            'Unable to save your profile. Please check the Firestore configuration.';
          break;

        default:
          this.errorMessage =
            firebaseError.message ||
            'Registration failed. Please try again.';
      }
    } finally {
      this.isSubmitting = false;
    }
  }
}
