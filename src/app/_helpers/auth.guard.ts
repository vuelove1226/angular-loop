import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';
import { AuthService } from '../_services/auth.service';
import { filter, map, take } from 'rxjs/operators';

export const AuthGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isLoaded$.pipe(
    filter((loaded) => loaded),
    take(1),
    map(() => {
      console.log(authService.isAuthenticated);
      if (authService.isAuthenticated) {
        return true;
      }

      return router.createUrlTree(['/login']);
    }),
  );
};
// export const AuthGuard: CanActivateFn = (
//   route: ActivatedRouteSnapshot,
//   state: RouterStateSnapshot,
// ) => {
//   const authService = inject(AuthService);
//   return authService.isAuthenticated;
// };
