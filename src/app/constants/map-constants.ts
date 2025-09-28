import { IncidentCategory } from '../core/models/incident';
import { Icon } from 'leaflet';
import * as L from 'leaflet';
import { markerIcon } from '../utils/map-utils';

export const DEFAULT_CENTER: L.LatLngExpression = [50.4501, 30.5234];
export const DEFAULT_ZOOM = 11;

export const MAP_ICONS_PATH = {
  Road: 'assets/leaflet/marker-road.png',
  Fire: 'assets/leaflet/marker-fire.png',
  Water: 'assets/leaflet/marker-water.png',
  Power: 'assets/leaflet/marker-power.png',
};

export const MAP_ICONS = {
  Road: markerIcon(MAP_ICONS_PATH.Road),
  Fire: markerIcon(MAP_ICONS_PATH.Fire),
  Water: markerIcon(MAP_ICONS_PATH.Water),
  Power: markerIcon(MAP_ICONS_PATH.Power),
};

export const MAP_CATEGORY_ICONS: Map<IncidentCategory, Icon> = new Map([
  [IncidentCategory.Road, MAP_ICONS.Road],
  [IncidentCategory.Fire, MAP_ICONS.Fire],
  [IncidentCategory.Water, MAP_ICONS.Water],
  [IncidentCategory.Power, MAP_ICONS.Power],
]);

export const MAP_LEGEND = L.Control.extend({
  onAdd: () => {
    const div = L.DomUtil.create('div', 'leaflet-legend');
    div.innerHTML = `...`;
    L.DomEvent.disableClickPropagation(div);
    return div;
  },
});
