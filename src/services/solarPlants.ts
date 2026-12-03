// frontend/src/services/solarPlants.ts
/**
 * Chamadas CRUD de instalações (`/solar-plants`).
 *
 * @module services/solarPlants
 */

import type { SolarPlant, SolarPlantCreate, SolarPlantUpdate } from "../types/solar";
import { request, requestAll } from "./http";

/** Rota base; a barra final nas coleções segue o backend. */
const BASE_PATH = "/solar-plants";

/** @returns Todos os registros. */
export function listSolarPlants(): Promise<SolarPlant[]> {
  return requestAll<SolarPlant>(`${BASE_PATH}/`);
}

/** @throws {ApiError} 404 se não existir. */
export function getSolarPlant(id: number): Promise<SolarPlant> {
  return request<SolarPlant>(`${BASE_PATH}/${id}`);
}

/** @throws {ApiError} 422 dados inválidos. */
export function createSolarPlant(data: SolarPlantCreate): Promise<SolarPlant> {
  return request<SolarPlant>(`${BASE_PATH}/`, { method: "POST", body: data });
}

/** Atualização parcial. @throws {ApiError} 404, 422 dados inválidos. */
export function updateSolarPlant(id: number, data: SolarPlantUpdate): Promise<SolarPlant> {
  return request<SolarPlant>(`${BASE_PATH}/${id}`, { method: "PATCH", body: data });
}

/** @throws {ApiError} 404 se não existir. */
export function deleteSolarPlant(id: number): Promise<void> {
  return request<void>(`${BASE_PATH}/${id}`, { method: "DELETE" });
}
