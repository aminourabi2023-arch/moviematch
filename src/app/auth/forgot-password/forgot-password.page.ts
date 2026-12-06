import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
  imports: [IonContent, ReactiveFormsModule, RouterLink],
})
export class ForgotPasswordPage {
  private readonly formBuilder = inject(FormBuilder);

  resetForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  attempted = false;
  submitted = false;

  onSubmit(): void {
    this.attempted = true;
    this.submitted = false;
    this.resetForm.markAllAsTouched();

    if (this.resetForm.invalid) {
      return;
    }

    // Firebase password reset will be implemented later.
    this.submitted = true;
  }
}
