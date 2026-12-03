// frontend/src/mocks/solarData.ts
import type { SolarPlant, GenerationReading } from "../types/solar";

export const MOCK_SOLAR_PLANTS: SolarPlant[] = [
  {
    id: 1,
    name: "Usina Solar Fortaleza I",
    power_kwp: 75.5,
    latitude: -3.7319,
    longitude: -38.5267,
  },
  {
    id: 2,
    name: "Usina Solar Eusébio",
    power_kwp: 120.0,
    latitude: -3.8901,
    longitude: -38.4506,
  },
  {
    id: 3,
    name: "Usina Solar Aquiraz",
    power_kwp: 120.0,
    latitude: -3.9876,
    longitude: -38.1234,
  },
  {
    id: 4,
    name: "Usina Solar Sobral",
    power_kwp: 120.0,
    latitude: -3.8765,
    longitude: -38.2345,
  },
  {
    id: 5,
    name: "Usina Solar Eusébio",
    power_kwp: 120.0,
    latitude: -3.7654,
    longitude: -38.3456,
  },
];

export const MOCK_GENERATION_READINGS: GenerationReading[] = [
  {
    id: 101,
    solar_plant_id: 1,
    reading_date: "2026-12-01",
    energy_kwh: 342.8,
    notes: "Céu limpo durante todo o dia",
  },
  {
    id: 102,
    solar_plant_id: 1,
    reading_date: "2026-12-02",
    energy_kwh: 298.4,
    notes: "Nuvens esparsas no período da tarde",
  },
  {
    id: 103,
    solar_plant_id: 2,
    reading_date: "2026-12-01",
    energy_kwh: 540.9,
    notes: "Operação nominal",
  },
  {
    id: 104,
    solar_plant_id: 4,
    reading_date: "2026-12-03",
    energy_kwh: 540.2,
    notes: "Operação nominal",
  },
  {
    id: 105,
    solar_plant_id: 4,
    reading_date: "2026-12-05",
    energy_kwh: 536.2,
    notes: "Operação nominal",
  },
  {
    id: 106,
    solar_plant_id: 4,
    reading_date: "2026-12-07",
    energy_kwh: 544.2,
    notes: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 107,
    solar_plant_id: 2,
    reading_date: "2026-12-01",
    energy_kwh: 540.1,
    notes: "Operação nominal",
  },
  {
    id: 108,
    solar_plant_id: 4,
    reading_date: "2026-12-01",
    energy_kwh: 540.1,
    notes: "Operação nominal",
  },
];