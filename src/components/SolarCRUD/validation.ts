// frontend/src/components/SolarCRUD/validation.ts
import type { SolarPlant, GenerationReading } from "../../types/solar";

export interface PlantValidation {
  isNameValid: boolean;
  isPowerValid: boolean;
  isLatValid: boolean;
  isLonValid: boolean;
  isFormValid: boolean;
}

export function validatePlantFields(
  name: string,
  powerKwp: string,
  latitude: string,
  longitude: string
): PlantValidation {
  const trimmedName = name.trim();
  const isNameValid = trimmedName.length >= 1 && trimmedName.length <= 100;

  const parsedPower = Number(powerKwp);
  const isPowerValid =
    powerKwp.trim() !== "" && !Number.isNaN(parsedPower) && parsedPower > 0;

  const parsedLat = Number(latitude);
  const isLatValid =
    latitude.trim() !== "" &&
    !Number.isNaN(parsedLat) &&
    parsedLat >= -90 &&
    parsedLat <= 90;

  const parsedLon = Number(longitude);
  const isLonValid =
    longitude.trim() !== "" &&
    !Number.isNaN(parsedLon) &&
    parsedLon >= -180 &&
    parsedLon <= 180;

  return {
    isNameValid,
    isPowerValid,
    isLatValid,
    isLonValid,
    isFormValid: isNameValid && isPowerValid && isLatValid && isLonValid,
  };
}

export interface ReadingValidation {
  isPlantIdValid: boolean;
  hasDuplicateDate: boolean;
  isDateValid: boolean;
  isEnergyValid: boolean;
  isNotesValid: boolean;
  isFormValid: boolean;
}

export function validateReadingFields(
  plants: SolarPlant[],
  readings: GenerationReading[],
  plantId: string,
  readingDate: string,
  energyKwh: string,
  notes: string,
  ignoreReadingId?: number
): ReadingValidation {
  const isPlantIdValid =
    plantId !== "" && plants.some((p) => p.id.toString() === plantId);

  const hasDuplicateDate =
    isPlantIdValid &&
    readingDate !== "" &&
    readings.some(
      (r) =>
        r.id !== ignoreReadingId &&
        r.solar_plant_id.toString() === plantId &&
        r.reading_date === readingDate
    );

  const isDateValid = readingDate !== "" && !hasDuplicateDate;

  const parsedEnergy = Number(energyKwh);
  const isEnergyValid =
    energyKwh.trim() !== "" && !Number.isNaN(parsedEnergy) && parsedEnergy >= 0;

  // Opcional: inicia como true (0 <= 500)
  const isNotesValid = notes.length <= 500;

  return {
    isPlantIdValid,
    hasDuplicateDate,
    isDateValid,
    isEnergyValid,
    isNotesValid,
    isFormValid:
      isPlantIdValid && isDateValid && isEnergyValid && isNotesValid,
  };
}