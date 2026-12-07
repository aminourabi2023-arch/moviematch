
import {
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import {
  AuthService,
  LoggedInUser,
} from '../core/auth/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [IonContent, RouterLink],
})
export class ProfilePage implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  user: LoggedInUser | null = null;
  isLoading = true;
  isLoggingOut = false;
  errorMessage = '';

  ngOnInit(): void {
    void this.loadProfile();
  }

  async loadProfile(): Promise<void> {
    this.isLoading = true;
    this.errorMessage = '';
    this.cdr.detectChanges();

    try {
      this.user =
        await this.authService.getCurrentActiveUser();

      if (!this.user) {
        await this.router.navigateByUrl('/login', {
          replaceUrl: true,
        });
        return;
      }
    } catch (error) {
      console.error('Load profile error:', error);
      this.errorMessage =
        'Unable to load your profile. Please try again.';
    } finally {
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  }

  async onLogout(): Promise<void> {
    if (this.isLoggingOut) {
      return;
    }

    this.isLoggingOut = true;
    this.cdr.detectChanges();

    try {
      await this.authService.logout();

      await this.router.navigateByUrl('/login', {
        replaceUrl: true,
      });
    } catch (error) {
      console.error('Logout error:', error);

      this.errorMessage =
        'Unable to sign out. Please try again.';

      this.isLoggingOut = false;
      this.cdr.detectChanges();
    }
  }
}
