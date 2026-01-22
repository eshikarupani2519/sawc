import { CanActivateChildFn, Router } from '@angular/router';
import { inject, PLATFORM_ID } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { isPlatformBrowser } from '@angular/common';

export const AuthGuard: CanActivateChildFn = (_childRoute, state) => {
  const platformId = inject(PLATFORM_ID);
  const auth = inject(AuthService);
  const router = inject(Router);
// console.log('Guard Check - Is Logged In:', auth.isLoggedIn());
if (!isPlatformBrowser(platformId)) {
    return true; 
  }
  if (auth.isLoggedIn()) {
   
    return true;
  }

  router.navigate(['/admin/login']);
  return false;
};
