// frontend/src/components/SolarCRUD/ReadingFields.tsx
import type { ReactElement } from "react";
import type { SolarPlant } from "../../types/solar";
import styles from "./SolarCRUD.module.css";

interface ReadingFieldsProps {
  plants: SolarPlant[];
  plantId: string;
  onPlantIdChange: (value: string) => void;
  readingDate: string;
  onReadingDateChange: (value: string) => void;
  energyKwh: string;
  onEnergyKwhChange: (value: string) => void;
  notes: string;
  onNotesChange: (value: string) => void;
}

export function ReadingFields({
  plants,
  plantId,
  onPlantIdChange,
  readingDate,
  onReadingDateChange,
  energyKwh,
  onEnergyKwhChange,
  notes,
  onNotesChange,
}: ReadingFieldsProps): ReactElement {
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
      </label>

      <label className={styles.field}>
        <span>Data da Leitura</span>
        <input
          type="date"
          required
          value={readingDate}
          onChange={(e) => onReadingDateChange(e.target.value)}
        />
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
      </label>
    </>
  );
}