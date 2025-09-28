import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IncidentFilters } from '../models/incident-filters';

@Injectable({
  providedIn: 'root',
})
export class FiltersService {
  private filtersSubject = new BehaviorSubject<IncidentFilters>({});
  private searchTermSubject = new BehaviorSubject<string>('');

  filters$ = this.filtersSubject.asObservable();
  searchTerm$ = this.searchTermSubject.asObservable();

  constructor() {}

  setFilters(filters: IncidentFilters) {
    this.filtersSubject.next(filters);
  }

  setSearchTerm(term: string) {
    this.searchTermSubject.next(term);
  }
}
