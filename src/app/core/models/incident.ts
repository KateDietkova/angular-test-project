export interface Incident {
  id: number;
  title: string;
  category: IncidentCategory;
  severity: number;
  createdAt: string;
  location: {
    lat: number;
    lng: number;
  };
  description: string;
}

export enum IncidentCategory {
  Road = 'Road',
  Fire = 'Fire',
  Water = 'Water',
  Power = 'Power',
}
