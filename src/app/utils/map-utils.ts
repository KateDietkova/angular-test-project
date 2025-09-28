import * as L from 'leaflet';

export function markerIcon(url1x: string) {
  return L.icon({
    iconUrl: url1x,
    iconSize: [32, 32],
    iconAnchor: [12, 40],
    popupAnchor: [0, -36],
    tooltipAnchor: [10, -28],
  });
}
