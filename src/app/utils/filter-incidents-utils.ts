import { Incident, IncidentCategory } from '../core/models/incident';
import { IncidentFilters } from '../core/models/incident-filters';

export function filterIncidentsUtils(incidents: Incident[], filters: IncidentFilters) {
  return incidents.filter((incident) => {
    if (
      filters.categories?.length &&
      !filters.categories.includes(incident.category as IncidentCategory)
    )
      return false;
    if (filters.severityMin && incident.severity < filters.severityMin) return false;
    if (filters.severityMax && incident.severity > filters.severityMax) return false;

    const createdDate = new Date(incident.createdAt);
    if (filters.dateFrom && createdDate < filters.dateFrom) return false;
    return !(filters.dateTo && createdDate > filters.dateTo);
  });
}
