import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { IncidentsService } from './incidents.service';
import { FiltersService } from './filters.service';
import { LoadingService } from './loading.service';
import { BehaviorSubject, of } from 'rxjs';
import { Incident, IncidentCategory } from '../models/incident';
import { HttpClient } from '@angular/common/http';
import { IncidentFilters } from '../models/incident-filters';

class MockFiltersService {
  private filtersSubject = new BehaviorSubject<IncidentFilters>({});
  private searchTermSubject = new BehaviorSubject<string>('');

  filters$ = this.filtersSubject.asObservable();
  searchTerm$ = this.searchTermSubject.asObservable();

  get filtersSubjectInstance() {
    return this.filtersSubject;
  }

  get searchTermSubjectInstance() {
    return this.searchTermSubject;
  }
}

describe('IncidentsService with inject()', () => {
  let service: IncidentsService;
  let loadingService: jasmine.SpyObj<LoadingService>;
  let filtersService: MockFiltersService;
  let mockHttpClient: jasmine.SpyObj<HttpClient>;

  const mockIncidents: Incident[] = [
    {
      id: 1,
      title: 'Fire',
      category: IncidentCategory.Fire,
      severity: 3,
      location: { lat: 1, lng: 1 },
      createdAt: '',
      description: '',
    },
    {
      id: 2,
      title: 'Flood',
      category: IncidentCategory.Water,
      severity: 5,
      location: { lat: 2, lng: 2 },
      createdAt: '',
      description: '',
    },
  ];

  beforeEach(() => {
    loadingService = jasmine.createSpyObj('LoadingService', ['show', 'hide']);
    filtersService = new MockFiltersService();

    mockHttpClient = jasmine.createSpyObj('HttpClient', ['get']);
    mockHttpClient.get.and.returnValue(of(mockIncidents));

    TestBed.configureTestingModule({
      providers: [
        { provide: HttpClient, useValue: mockHttpClient },
        IncidentsService,
        { provide: LoadingService, useValue: loadingService },
        { provide: FiltersService, useValue: filtersService },
      ],
    });

    service = TestBed.inject(IncidentsService);
  });

  it('should fetch incidents', (done) => {
    service['incidents$'].subscribe((incidents) => {
      expect(incidents.length).toBe(2);
      expect(incidents[0].title).toBe('Fire');
      done();
    });
  });

  it('should get incident by id', (done) => {
    service.getById('1').subscribe((incident) => {
      expect(incident?.title).toBe('Fire');
      expect(loadingService.show).toHaveBeenCalled();
      expect(loadingService.hide).toHaveBeenCalled();
      done();
    });
  });

  it('should return undefined if id not found', (done) => {
    service.getById('999').subscribe((incident) => {
      expect(incident).toBeUndefined();
      done();
    });
  });

  it('should filter incidents correctly and call loadingService', fakeAsync(() => {
    let result: Incident[] | undefined;

    service.filteredIncidents$.subscribe((res) => (result = res));

    tick(300);
    expect(result?.length).toBe(2);
    expect(loadingService.show).toHaveBeenCalled();
    expect(loadingService.hide).toHaveBeenCalled();

    filtersService.searchTermSubjectInstance.next('fire');
    tick(300);
    expect(result?.length).toBe(1);
    expect(result?.[0].title).toBe('Fire');

    filtersService.searchTermSubjectInstance.next('');
    filtersService.filtersSubjectInstance.next({ severityMin: 5, severityMax: 5 });
    tick(300);
    expect(result?.length).toBe(1);
    expect(result?.[0].title).toBe('Flood');
  }));
});
