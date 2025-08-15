import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path:'',
    loadChildren: () => import('./shared/home.routes').then(R => R.HOME_ROUTES)

  }
];
