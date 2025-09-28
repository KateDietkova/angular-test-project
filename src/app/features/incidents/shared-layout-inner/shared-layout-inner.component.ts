import { Component } from '@angular/core';
import { FiltersComponent } from '../components/filters/filters.component';
import { IncidentFilters } from '../../../core/models/incident-filters';
import { FiltersService } from '../../../core/services/filters.service';

@Component({
  selector: 'app-shared-layout-inner',
  standalone: true,
  imports: [FiltersComponent],
  templateUrl: './shared-layout-inner.component.html',
  styleUrl: './shared-layout-inner.component.scss',
})
export class SharedLayoutInnerComponent {
  constructor(private filtersService: FiltersService) {}
  onFiltersChange(filters: IncidentFilters) {
    this.filtersService.setFilters(filters);
  }
}
