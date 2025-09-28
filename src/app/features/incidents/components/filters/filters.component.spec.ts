import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { FiltersComponent } from './filters.component';
import { IncidentFilters } from '../../../../core/models/incident-filters';
import { IncidentCategory } from '../../../../core/models/incident';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MatNativeDateModule, MAT_DATE_LOCALE } from '@angular/material/core';

describe('FiltersComponent', () => {
  let component: FiltersComponent;
  let fixture: ComponentFixture<FiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltersComponent, MatNativeDateModule],
      providers: [provideAnimations(), { provide: MAT_DATE_LOCALE, useValue: 'en-US' }],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with default values', () => {
    const formValue = component.form.value;
    expect(formValue.categories).toEqual([]);
    expect(formValue.severityMin).toBe(1);
    expect(formValue.severityMax).toBe(5);
    expect(formValue.dateFrom).toBeNull();
    expect(formValue.dateTo).toBeNull();
  });

  it('should have categoryList populated from IncidentCategory enum', () => {
    expect(component.categoryList).toEqual(Object.values(IncidentCategory));
  });

  it('should emit filtersChange when form values change', fakeAsync(() => {
    let emitted: IncidentFilters | undefined;
    component.filtersChange.subscribe((value) => (emitted = value));

    component.form.patchValue({ severityMin: 2 });
    tick();
    expect(emitted?.severityMin).toBe(2);

    component.form.patchValue({ categories: [IncidentCategory.Fire] });
    tick();
    expect(emitted?.categories).toEqual([IncidentCategory.Fire]);
  }));

  it('should emit correct dates in filtersChange', fakeAsync(() => {
    let emitted: IncidentFilters | undefined;
    component.filtersChange.subscribe((value) => (emitted = value));

    const from = new Date(2023, 0, 1);
    const to = new Date(2023, 0, 31);

    component.form.patchValue({ dateFrom: from, dateTo: to });
    tick();

    expect(emitted?.dateFrom).toEqual(from);
    expect(emitted?.dateTo).toEqual(to);
  }));
});
