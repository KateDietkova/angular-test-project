import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IncidentsService } from '../../../../core/services/incidents.service';
import { filter, map, shareReplay, switchMap } from 'rxjs';
import { Incident } from '../../../../core/models/incident';
import { AsyncPipe, Location } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { LoadingService } from '../../../../core/services/loading.service';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { IncidentCardComponent } from '../../components/incident-card/incident-card.component';

@Component({
  selector: 'app-incident-details-page',
  standalone: true,
  templateUrl: './incident-details-page.component.html',
  styleUrl: './incident-details-page.component.scss',
  imports: [AsyncPipe, NgxSkeletonLoaderComponent, MatIcon, MatButton, IncidentCardComponent],
})
export class IncidentDetailsPageComponent {
  private route = inject(ActivatedRoute);
  private incidentsService = inject(IncidentsService);
  public loadingService = inject(LoadingService);
  private location = inject(Location);

  incident$ = this.route.paramMap.pipe(
    map((pm) => pm.get('id')),
    filter((id): id is string => !!id),
    switchMap((id) => this.incidentsService.getById(id)),
    shareReplay({ bufferSize: 1, refCount: true }),
  );
  incidentSig = toSignal<Incident | undefined>(this.incident$, { initialValue: undefined });

  backClicked() {
    this.location.back();
  }
}
