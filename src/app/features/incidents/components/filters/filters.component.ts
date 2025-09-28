import { Component, EventEmitter, Output } from '@angular/core';
import { IncidentFilters } from '../../../../core/models/incident-filters';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { distinctUntilChanged } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { NgForOf } from '@angular/common';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatInput, MatInputModule } from '@angular/material/input';
import { IncidentCategory } from '../../../../core/models/incident';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  selector: 'app-filters',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatSelectModule,
    NgForOf,
    MatDatepickerToggle,
    MatDatepicker,
    MatDatepickerInput,
    MatInput,
    MatSliderModule,
    MatInputModule,
  ],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {
  @Output() filtersChange = new EventEmitter<IncidentFilters>();

  form!: FormGroup;
  categoryList: IncidentCategory[] = Object.values(IncidentCategory);

  constructor(private fb: FormBuilder) {
    this.initForm();
  }

  initForm() {
    this.form = this.fb.group({
      categories: [[]],
      severityMin: [1],
      severityMax: [5],
      dateFrom: [null],
      dateTo: [null],
    });

    this.subscribeToForm();
  }

  subscribeToForm() {
    this.form.valueChanges
      .pipe(distinctUntilChanged())
      .subscribe((value) => this.filtersChange.emit(value));
  }
}
