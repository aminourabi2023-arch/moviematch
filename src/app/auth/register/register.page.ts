
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonContent } from '@ionic/angular';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  imports: [IonContent, ReactiveFormsModule, RouterLink],
})
export class RegisterPage {
  private readonly formBuilder = inject(FormBuilder);

  registerForm = this.formBuilder.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    age: ['', [Validators.required, Validators.min(1)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  selectedPhoto: File | null = null;
  photoPreview: string | null = null;
  attempted = false;

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    this.selectedPhoto = file;

    const reader = new FileReader();

    reader.onload = () => {
      this.photoPreview = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  onSubmit(): void {
    this.attempted = true;
    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid || !this.selectedPhoto) {
      return;
    }

    // Firebase registration will be implemented later.
  }
}
