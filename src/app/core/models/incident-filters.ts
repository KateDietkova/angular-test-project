import { IncidentCategory } from './incident';

export interface IncidentFilters {
  categories?: IncidentCategory[];
  severityMin?: number;
  severityMax?: number;
  dateFrom?: Date;
  dateTo?: Date;
}
