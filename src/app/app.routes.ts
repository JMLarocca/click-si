import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home.page';
import { V1Page } from './pages/v1/v1.page';
import { V2Page } from './pages/v2/v2.page';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Clicksi | Versiones' },
  { path: 'v1', component: V1Page, title: 'Clicksi | Versión 1' },
  { path: 'v2', component: V2Page, title: 'Clicksi | Versión 2' },
  { path: '**', redirectTo: '' },
];
