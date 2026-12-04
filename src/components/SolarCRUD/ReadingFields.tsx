// frontend/src/components/SolarCRUD/ReadingFields.tsx
/**
 * Campos de formulário de uma leitura de geração.
 *
 * @packageDocumentation
 */

import type { ReactElement } from "react";

import type { GenerationReading, SolarPlant } from "../../types/solar";
import { getHintClass } from "./hints";
import { validateReadingFields, type ReadingFormValues } from "./validation";
import styles from "./SolarCRUD.module.css";

/** Propriedades de {@link ReadingFields}. */
interface ReadingFieldsProps {
  /** Valores atuais dos campos. */
  values: ReadingFormValues;
  /** Chamado com os novos valores a cada alteração. */
  onChange: (values: ReadingFormValues) => void;
  /** Instalações carregadas da API. */
  plants: SolarPlant[];
  /** Leituras carregadas da API. */
  readings: GenerationReading[];
  /** Leitura em edição. */
  ignoreReadingId?: number;
  /** Trava a instalação: a API não permite trocá-la em uma leitura. */
  isPlantLocked?: boolean;
}

/**
 * Campos controlados, reutilizados na criação e na atualização.
 *
 * @param props - Propriedades do componente.
 * @returns Os campos com suas dicas de validação.
 */
export function ReadingFields({
  values,
  onChange,
  plants,
  readings,
  ignoreReadingId,
  isPlantLocked = false,
}: ReadingFieldsProps): ReactElement {
  const validation = validateReadingFields(
    values,
    plants,
    readings,
    ignoreReadingId,
  );
  const setField = (field: keyof ReadingFormValues, value: string): void =>
    onChange({ ...values, [field]: value });

  return (
    <>
      <label className={styles.field}>
        <span>Instalação</span>
        <select
          required
          disabled={isPlantLocked}
          value={values.plantId}
          onChange={(event) => setField("plantId", event.target.value)}
        >
          <option value="" disabled>
            Selecione uma usina...
          </option>
          {plants.map((plant) => (
            <option key={plant.id} value={plant.id}>
              #{plant.id} - {plant.name}
            </option>
          ))}
        </select>
        <span className={getHintClass(values.plantId, validation.isPlantIdValid)}>
          {isPlantLocked
            ? "A instalação de uma leitura não pode ser alterada"
            : validation.isPlantIdValid
              ? "Instalação selecionada"
              : "Selecione uma instalação"}
        </span>
      </label>

      <label className={styles.field}>
        <span>Data da Leitura</span>
        <input
          type="date"
          required
          value={values.readingDate}
          onChange={(event) => setField("readingDate", event.target.value)}
        />
        <span className={getHintClass(values.readingDate, validation.isDateValid)}>
          {validation.hasDuplicateDate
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
          value={values.energyKwh}
          onChange={(event) => setField("energyKwh", event.target.value)}
          placeholder="Ex: 310.5"
        />
        <span className={getHintClass(values.energyKwh, validation.isEnergyValid)}>
          Valor mínimo: 0 kWh
        </span>
      </label>

      <label className={styles.field}>
        <span>Observações</span>
        <input
          type="text"
          maxLength={500}
          value={values.notes}
          onChange={(event) => setField("notes", event.target.value)}
          placeholder="Opcional (até 500 caracteres)"
        />
        <span className={getHintClass(values.notes, validation.isNotesValid)}>
          Opcional — máximo de 500 caracteres ({values.notes.length}/500)
        </span>
      </label>
    </>
  );
}
