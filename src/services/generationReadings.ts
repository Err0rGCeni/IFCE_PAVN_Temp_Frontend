// frontend/src/services/generationReadings.ts
/**
 * Chamadas CRUD de leituras de geração (`/generation-readings`).
 *
 * @module services/generationReadings
 */

import type { GenerationReading, GenerationReadingCreate, GenerationReadingUpdate } from "../types/solar";
import { request, requestAll } from "./http";

/** Rota base; a barra final nas coleções segue o backend. */
const BASE_PATH = "/generation-readings";

/** @returns Todos os registros. */
export function listGenerationReadings(): Promise<GenerationReading[]> {
  return requestAll<GenerationReading>(`${BASE_PATH}/`);
}

/** @throws {ApiError} 404 se não existir. */
export function getGenerationReading(id: number): Promise<GenerationReading> {
  return request<GenerationReading>(`${BASE_PATH}/${id}`);
}

/** @throws {ApiError} 409 data repetida, 422 dados inválidos. */
export function createGenerationReading(data: GenerationReadingCreate): Promise<GenerationReading> {
  return request<GenerationReading>(`${BASE_PATH}/`, { method: "POST", body: data });
}

/** Atualização parcial. @throws {ApiError} 404, 409 data repetida, 422 dados inválidos. */
export function updateGenerationReading(id: number, data: GenerationReadingUpdate): Promise<GenerationReading> {
  return request<GenerationReading>(`${BASE_PATH}/${id}`, { method: "PATCH", body: data });
}

/** @throws {ApiError} 404 se não existir. */
export function deleteGenerationReading(id: number): Promise<void> {
  return request<void>(`${BASE_PATH}/${id}`, { method: "DELETE" });
}
