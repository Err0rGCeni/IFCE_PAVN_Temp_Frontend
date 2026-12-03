// frontend/src/types/solar.ts
export interface GenerationReading {
  id: number;
  solar_plant_id: number;
  reading_date: string;
  energy_kwh: number;
  notes: string;
}

export interface SolarPlant {
  id: number;
  name: string;
  power_kwp: number;
  latitude: number;
  longitude: number;
}