import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { tap } from 'rxjs';
import { Incident } from '../../../../core/models/incident';
import { IncidentsService } from '../../../../core/services/incidents.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { SharedLayoutInnerComponent } from '../../shared-layout-inner/shared-layout-inner.component';
import { MapService } from '../../../../core/services/map.service';
import { LoadingService } from '../../../../core/services/loading.service';

@Component({
  selector: 'app-incident-map-page',
  standalone: true,
  imports: [SharedLayoutInnerComponent],
  templateUrl: './incident-map-page.component.html',
  styleUrl: './incident-map-page.component.scss',
})
export class IncidentMapPageComponent implements OnInit, OnDestroy {
  @ViewChild('map', { static: true }) mapEl!: ElementRef<HTMLDivElement>;

  private readonly destroyRef = inject(DestroyRef);
  private incidentsService = inject(IncidentsService);
  private mapService = inject(MapService);
  public loadingService = inject(LoadingService);

  ngOnInit() {
    this.loadingService.show();
    this.mapService.initMap(this.mapEl.nativeElement);

    this.incidentsService.filteredIncidents$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        tap((list: Incident[]) => this.mapService.drawMarkers(list)),
        tap((list: Incident[]) => {
          if (!list.length) return;
          if (!this.mapService.hasFitted) this.mapService.focusMap(list);
          this.loadingService.hide();
        }),
      )
      .subscribe();
  }

  ngOnDestroy() {
    this.mapService.destroy();
  }
}
