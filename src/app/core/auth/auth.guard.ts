
import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router,
} from '@angular/router';

import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  try {
    const user = await authService.getCurrentActiveUser();

    if (user) {
      return true;
    }

    return router.createUrlTree(['/login']);
  } catch (error) {
    console.error('Authentication guard error:', error);

    // Fail closed if the session or profile cannot be verified.
    return router.createUrlTree(['/login']);
  }
};
