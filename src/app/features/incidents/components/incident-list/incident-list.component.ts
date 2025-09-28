import { AfterViewInit, Component, inject, Input, ViewChild } from '@angular/core';
import { Incident } from '../../../../core/models/incident';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatRippleModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ListService } from '../../../../core/services/list.service';
import { INCIDENT_TABLE_COLUMNS } from './incident-table.config';

@Component({
  selector: 'app-incident-list',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatChipsModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatRippleModule,
    MatProgressSpinnerModule,
    DatePipe,
    RouterLink,
  ],
  templateUrl: './incident-list.component.html',
  styleUrl: './incident-list.component.scss',
})
export class IncidentListComponent implements AfterViewInit {
  public listService = inject(ListService<Incident>);

  @Input() set incidents(value: Incident[] | null) {
    this.listService.data = value;
  }

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = INCIDENT_TABLE_COLUMNS;

  ngAfterViewInit() {
    this.listService.connectPaginator(this.paginator);
    this.listService.connectSort(this.sort);
  }
}
