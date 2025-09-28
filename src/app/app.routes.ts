import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/incidents/incidents.module').then((m) => m.IncidentsModule),
  },
  {
    path: 'incidents/:id',
    loadComponent: () =>
      import(
        './features/incidents/pages/incident-details-page/incident-details-page.component'
      ).then((m) => m.IncidentDetailsPageComponent),
  },
];
