import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const userId = localStorage.getItem('userId');

  if(userId){
    return true;
  } else {
    alert('You need to be logged in to access this page');
    const router = inject(Router);
    router.navigate(['/login']);
    return false;
  }
};
