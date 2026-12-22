import { Routes } from '@angular/router';
import { Home } from './pages/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Priyank Mistry | Full Stack Software Engineer' },
  {
    path: 'inventoryhub',
    loadComponent: () => import('./pages/inventoryhub').then((m) => m.InventoryHub),
    title: 'InventoryHub case study | Priyank Mistry',
  },
];
