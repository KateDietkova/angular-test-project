import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IncidentListComponent } from './incident-list.component';
import { Incident, IncidentCategory } from '../../../../core/models/incident';
import { ListService } from '../../../../core/services/list.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideLocationMocks } from '@angular/common/testing';
import { INCIDENT_TABLE_COLUMNS } from './incident-table.config';

describe('IncidentListComponent', () => {
  let component: IncidentListComponent;
  let fixture: ComponentFixture<IncidentListComponent>;
  const listServiceSpy = jasmine.createSpyObj('ListService', ['connectPaginator', 'connectSort']);
  (listServiceSpy as any).data = null;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncidentListComponent],
      providers: [
        { provide: ListService, useValue: listServiceSpy },
        provideNoopAnimations(),
        provideRouter([]),
        provideLocationMocks(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IncidentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set incidents input into listService.data', () => {
    const mockIncidents: Incident[] = [
      {
        id: 1,
        title: 'Fire',
        severity: 3,
        category: IncidentCategory.Fire,
        createdAt: new Date().toISOString(),
        location: { lat: 50.45, lng: 30.52 },
        description: '',
      },
    ];

    component.incidents = mockIncidents;
    fixture.detectChanges();
    expect((listServiceSpy as any).data).toEqual(mockIncidents);
  });

  it('should call connectPaginator and connectSort in ngAfterViewInit', () => {
    const paginator = {} as MatPaginator;
    const sort = {} as MatSort;

    component.paginator = paginator;
    component.sort = sort;

    component.ngAfterViewInit();

    expect(listServiceSpy.connectPaginator).toHaveBeenCalledWith(paginator);
    expect(listServiceSpy.connectSort).toHaveBeenCalledWith(sort);
  });

  it('should have displayedColumns equal to INCIDENT_TABLE_COLUMNS', () => {
    expect(component.displayedColumns).toEqual(INCIDENT_TABLE_COLUMNS);
  });
});
