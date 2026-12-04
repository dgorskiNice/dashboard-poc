import { Routes } from '@angular/router';
import { GridsterPageComponent } from './gridster-page.component';
import { GridstackPageComponent } from './gridstack-page.component';

export const routes: Routes = [
  { path: 'gridstack', component: GridstackPageComponent },
  { path: 'gridster', component: GridsterPageComponent },
  { path: '**', redirectTo: 'gridstack' },
];
