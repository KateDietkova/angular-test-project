import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'list',
    pathMatch: 'full',
  },
  {
    path: 'list',
    loadComponent: () =>
      import('./pages/incidents-list-page/incidents-list-page.component').then(
        (m) => m.IncidentsListPageComponent,
      ),
  },
  {
    path: 'map',
    loadComponent: () =>
      import('./pages/incident-map-page/incident-map-page.component').then(
        (m) => m.IncidentMapPageComponent,
      ),
  },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class IncidentsRoutingModule {}
