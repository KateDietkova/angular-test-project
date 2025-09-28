import { Component, Input, Signal } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { getSeverityClass } from '../../../../utils/severity-utils';
import { Incident } from '../../../../core/models/incident';

@Component({
  selector: 'app-incident-card',
  standalone: true,
  imports: [DatePipe, MatCardModule, NgClass],
  templateUrl: './incident-card.component.html',
  styleUrl: './incident-card.component.scss',
})
export class IncidentCardComponent {
  @Input() incidentSig!: Signal<Incident | undefined>;
  protected readonly getSeverityClass = getSeverityClass;
}
