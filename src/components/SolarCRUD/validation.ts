// frontend/src/components/SolarCRUD/validation.ts
/**
 * Validações dos formulários, com as mesmas regras dos schemas do backend.
 *
 * Servem para dar retorno imediato; o backend continua sendo a autoridade.
 *
 * @module SolarCRUD/validation
 */

import type { GenerationReading, SolarPlant } from "../../types/solar";

/** Valores digitados no formulário de instalação (sempre texto). */
export interface PlantFormValues {
  name: string;
  powerKwp: string;
  latitude: string;
  longitude: string;
}

/** Valores digitados no formulário de leitura (sempre texto). */
export interface ReadingFormValues {
  plantId: string;
  readingDate: string;
  energyKwh: string;
  notes: string;
}

/** Formulário de instalação vazio. */
export const EMPTY_PLANT_FORM: PlantFormValues = {
  name: "",
  powerKwp: "",
  latitude: "",
  longitude: "",
};

/** Formulário de leitura vazio. */
export const EMPTY_READING_FORM: ReadingFormValues = {
  plantId: "",
  readingDate: "",
  energyKwh: "",
  notes: "",
};

/** Resultado da validação de uma instalação. */
export interface PlantValidation {
  isNameValid: boolean;
  isPowerValid: boolean;
  isLatitudeValid: boolean;
  isLongitudeValid: boolean;
  isFormValid: boolean;
}

/** Resultado da validação de uma leitura. */
export interface ReadingValidation {
  isPlantIdValid: boolean;
  hasDuplicateDate: boolean;
  isDateValid: boolean;
  isEnergyValid: boolean;
  isNotesValid: boolean;
  isFormValid: boolean;
}

/**
 * Converte um texto em número finito.
 *
 * @param rawValue - Texto digitado.
 * @returns O número, ou `NaN` se vazio ou inválido (`Number("")` daria 0).
 */
function parseNumber(rawValue: string): number {
  if (rawValue.trim() === "") return Number.NaN;
  const value = Number(rawValue);
  return Number.isFinite(value) ? value : Number.NaN;
}

/**
 * Valida os campos de uma instalação.
 *
 * @param values - Valores do formulário.
 * @returns A situação de cada campo e do formulário.
 */
export function validatePlantFields(values: PlantFormValues): PlantValidation {
  const nameLength = values.name.trim().length;
  const isNameValid = nameLength >= 1 && nameLength <= 100;
  // Comparações com NaN são sempre falsas.
  const isPowerValid = parseNumber(values.powerKwp) > 0;
  const isLatitudeValid = Math.abs(parseNumber(values.latitude)) <= 90;
  const isLongitudeValid = Math.abs(parseNumber(values.longitude)) <= 180;

  return {
    isNameValid,
    isPowerValid,
    isLatitudeValid,
    isLongitudeValid,
    isFormValid:
      isNameValid && isPowerValid && isLatitudeValid && isLongitudeValid,
  };
}

/**
 * Valida os campos de uma leitura, inclusive a unicidade por usina e dia.
 *
 * @param values - Valores do formulário.
 * @param plants - Instalações existentes.
 * @param readings - Leituras existentes.
 * @param ignoreReadingId - Leitura em edição, que não conta como duplicata.
 * @returns A situação de cada campo e do formulário.
 */
export function validateReadingFields(
  values: ReadingFormValues,
  plants: SolarPlant[],
  readings: GenerationReading[],
  ignoreReadingId?: number,
): ReadingValidation {
  const { plantId, readingDate, energyKwh, notes } = values;
  const isPlantIdValid = plants.some((plant) => String(plant.id) === plantId);

  const hasDuplicateDate = readings.some(
    (reading) =>
      reading.id !== ignoreReadingId &&
      String(reading.solar_plant_id) === plantId &&
      reading.reading_date === readingDate,
  );

  const isDateValid = readingDate !== "" && !hasDuplicateDate;
  const isEnergyValid = parseNumber(energyKwh) >= 0;
  const isNotesValid = notes.length <= 500;

  return {
    isPlantIdValid,
    hasDuplicateDate,
    isDateValid,
    isEnergyValid,
    isNotesValid,
    isFormValid: isPlantIdValid && isDateValid && isEnergyValid && isNotesValid,
  };
}
