import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, combineLatest, delay, map, Observable, of, shareReplay, tap } from 'rxjs';
import { Incident } from '../models/incident';
import { filterIncidentsUtils } from '../../utils/filter-incidents-utils';
import { FiltersService } from './filters.service';
import { LoadingService } from './loading.service';

@Injectable({
  providedIn: 'root',
})
export class IncidentsService {
  private readonly http = inject(HttpClient);
  private readonly filtersService = inject(FiltersService);
  private readonly loadingService = inject(LoadingService);

  private readonly incidents$ = this.http.get<Incident[]>('assets/incidents_kyiv_uk.json').pipe(
    catchError(() => of([])),
    shareReplay({ bufferSize: 1, refCount: true }),
  );

  readonly filteredIncidents$: Observable<Incident[]> = combineLatest([
    this.incidents$,
    this.filtersService.filters$,
    this.filtersService.searchTerm$,
  ]).pipe(
    tap(() => this.loadingService.show()),
    delay(300),
    map(([incidents, filters, search]) => {
      let out = filterIncidentsUtils(incidents, filters);
      if (search) out = out.filter((i) => (i.title ?? '').toLowerCase().includes(search));
      return out;
    }),
    shareReplay({ bufferSize: 1, refCount: true }),
    tap(() => this.loadingService.hide()),
  );

  getById(id: string | null) {
    const parsedId = id ? +id : null;
    if (parsedId === null) return of(undefined);

    return this.incidents$.pipe(
      tap(() => this.loadingService.show()),
      delay(1000),
      map((incidents) => incidents.find((incident) => incident.id === parsedId)),
      tap(() => this.loadingService.hide()),
    );
  }
}
