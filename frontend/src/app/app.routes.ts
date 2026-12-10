import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/public/home').then((page) => page.Home),
  },
  {
    path: '**',
    title: 'Página não encontrada | Jovem Plan E.C.',
    loadComponent: () => import('./features/public/not-found').then((page) => page.NotFound),
  },
];
