import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  DEFAULT_CENTER,
  DEFAULT_ZOOM,
  MAP_CATEGORY_ICONS,
  MAP_ICONS_PATH,
  MAP_LEGEND,
} from '../../constants/map-constants';
import { Incident } from '../models/incident';
import * as L from 'leaflet';

@Injectable({
  providedIn: 'root',
})
export class MapService {
  private map!: L.Map;
  private markersLayer!: L.LayerGroup;
  private legendControl?: L.Control;
  hasFitted = false;

  constructor(private router: Router) {}

  initMap(container: HTMLDivElement) {
    this.map = L.map(container, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OSM',
    }).addTo(this.map);

    this.markersLayer = L.layerGroup().addTo(this.map);
    this.addLegend();
  }

  private addLegend() {
    this.legendControl = new MAP_LEGEND({ position: 'bottomright' });
    this.legendControl.onAdd = () => {
      const div = L.DomUtil.create('div', 'leaflet-legend');
      div.innerHTML = `
        <h4>Категорії</h4>
        <ul>
          <li><img src="${MAP_ICONS_PATH.Road}" alt="Road"> Дорога</li>
          <li><img src="${MAP_ICONS_PATH.Fire}" alt="Fire"> Пожежа</li>
          <li><img src="${MAP_ICONS_PATH.Water}" alt="Water"> Вода</li>
          <li><img src="${MAP_ICONS_PATH.Power}" alt="Power"> Електрика</li>
        </ul>
      `;
      L.DomEvent.disableClickPropagation(div);
      return div;
    };
    this.legendControl.addTo(this.map);
  }

  drawMarkers(incidents: Incident[]) {
    this.markersLayer.clearLayers();

    for (const i of incidents) {
      const icon = MAP_CATEGORY_ICONS.get(i.category);
      if (!icon) continue;

      const marker = L.marker([i.location.lat, i.location.lng], { icon });
      marker.bindPopup(this.renderPopup(i), {
        maxWidth: 260,
        autoPan: true,
        closeButton: true,
        className: 'incident-popup',
        keepInView: true,
      });
      marker.addTo(this.markersLayer);
    }
  }

  private renderPopup(i: Incident): HTMLElement {
    const div = L.DomUtil.create('div', 'popup');
    div.innerHTML = `
      <a href="/incidents/${i.id}" class="incident-link">
        <h4>${i.title ?? 'Подія'}</h4>
      </a>
      <div class="meta">
        <div><b>Категорія:</b> ${i.category}</div>
        ${i.description ? `<div>${i.description}</div>` : ''}
      </div>
    `;

    const link = div.querySelector<HTMLAnchorElement>('.incident-link');

    if (link) {
      L.DomEvent.on(link, 'click', (ev: Event) => {
        L.DomEvent.preventDefault(ev);
        L.DomEvent.stopPropagation(ev);
        void this.router.navigate(['/incidents', i.id]);
      });
    }

    L.DomEvent.disableClickPropagation(div);
    return div;
  }

  focusMap(incidents: Incident[]) {
    if (!incidents.length) return;

    requestAnimationFrame(() => {
      this.map.invalidateSize();

      if (incidents.length > 0) {
        const bounds = L.latLngBounds(
          incidents.map((i) => [i.location.lat, i.location.lng] as [number, number]),
        );
        this.map.fitBounds(bounds, { padding: [24, 24], maxZoom: 15, animate: true });
        this.hasFitted = true;
      }
    });
  }

  destroy() {
    this.legendControl?.remove();
    this.map.remove();
  }
}
