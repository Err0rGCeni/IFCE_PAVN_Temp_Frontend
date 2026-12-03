// frontend/src/components/SolarCRUD/ReadingFields.tsx
import type { ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { validateReadingFields } from "./validation";
import styles from "./SolarCRUD.module.css";

interface ReadingFieldsProps {
  plants: SolarPlant[];
  readings?: GenerationReading[];
  ignoreReadingId?: number;
  plantId: string;
  onPlantIdChange: (value: string) => void;
  readingDate: string;
  onReadingDateChange: (value: string) => void;
  energyKwh: string;
  onEnergyKwhChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
}

function getHintClass(rawValue: string, isValid: boolean): string {
  if (rawValue === "") return styles.fieldHint;
  return isValid ? styles.hintSuccess : styles.hintDanger;
}

export function ReadingFields({
  plants,
  readings = [],
  ignoreReadingId,
  plantId,
  onPlantIdChange,
  readingDate,
  onReadingDateChange,
  energyKwh,
  onEnergyKwhChange,
  notes,
  onNotesChange,
}: ReadingFieldsProps): ReactElement {
  const {
    isPlantIdValid,
    hasDuplicateDate,
    isDateValid,
    isEnergyValid,
    isNotesValid,
  } = validateReadingFields(
    plants,
    readings,
    plantId,
    readingDate,
    energyKwh,
    notes,
    ignoreReadingId
  );

  return (
    <>
      <label className={styles.field}>
        <span>Instalação (FK)</span>
        <select
          required
          value={plantId}
          onChange={(e) => onPlantIdChange(e.target.value)}
        >
          <option value="" disabled>
            Selecione uma usina...
          </option>
          {plants.map((p) => (
            <option key={p.id} value={p.id}>
              #{p.id} - {p.name}
            </option>
          ))}
        </select>
        <span className={getHintClass(plantId, isPlantIdValid)}>
          {isPlantIdValid
            ? "Instalação selecionada"
            : "Selecione uma instalação válida"}
        </span>
      </label>

      <label className={styles.field}>
        <span>Data da Leitura</span>
        <input
          type="date"
          required
          value={readingDate}
          onChange={(e) => onReadingDateChange(e.target.value)}
        />
        <span className={getHintClass(readingDate, isDateValid)}>
          {hasDuplicateDate
            ? "Já existe leitura para esta usina nesta data"
            : "Máximo de 1 leitura por usina/dia"}
        </span>
      </label>

      <label className={styles.field}>
        <span>Energia Gerada (kWh)</span>
        <input
          type="number"
          step="any"
          min={0}
          required
          value={energyKwh}
          onChange={(e) => onEnergyKwhChange(e.target.value)}
          placeholder="Ex: 310.5"
        />
        <span className={getHintClass(energyKwh, isEnergyValid)}>
          Valor mínimo: 0 kWh
        </span>
      </label>

      <label className={styles.field}>
        <span>Observações</span>
        <input
          type="text"
          maxLength={500}
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Opcional (até 500 caracteres)"
        />
        <span className={getHintClass(notes, isNotesValid)}>
          Opcional — máximo de 500 caracteres ({notes.length}/500)
        </span>
      </label>
    </>
  );
}