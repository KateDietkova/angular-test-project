import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { IncidentListComponent } from '../../components/incident-list/incident-list.component';
import { Incident } from '../../../../core/models/incident';
import { IncidentsService } from '../../../../core/services/incidents.service';
import { AsyncPipe } from '@angular/common';
import { SearchFieldComponent } from '../../components/search-field/search-field.component';
import { FiltersService } from '../../../../core/services/filters.service';
import { NgxSkeletonLoaderComponent } from 'ngx-skeleton-loader';
import { LoadingService } from '../../../../core/services/loading.service';
import { SharedLayoutInnerComponent } from '../../shared-layout-inner/shared-layout-inner.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NotFoundComponent } from '../../../common/not-found/not-found.component';

@Component({
  selector: 'app-incidents-list-page',
  standalone: true,
  imports: [
    IncidentListComponent,
    SearchFieldComponent,
    NgxSkeletonLoaderComponent,
    SharedLayoutInnerComponent,
    NotFoundComponent,
    AsyncPipe,
  ],
  templateUrl: './incidents-list-page.component.html',
  styleUrl: './incidents-list-page.component.scss',
})
export class IncidentsListPageComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  incidents: Incident[] = [];
  loading = false;

  constructor(
    private incidentsService: IncidentsService,
    public filtersService: FiltersService,
    public loadingService: LoadingService,
  ) {}

  ngOnInit() {
    this.loadingSubscribe();
    this.filteredIncidentsSubscribe();
  }

  loadingSubscribe() {
    this.loadingService.loading$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => (this.loading = value));
  }

  filteredIncidentsSubscribe() {
    this.incidentsService.filteredIncidents$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((list) => (this.incidents = list));
  }

  onSearchChange(term: string) {
    this.filtersService.setSearchTerm(term);
  }
}
