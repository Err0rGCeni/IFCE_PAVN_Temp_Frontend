// frontend/src/components/SolarCRUD/PlantFields.tsx
/**
 * Campos de formulário de uma instalação solar.
 *
 * @packageDocumentation
 */

import type { ReactElement } from "react";

import { getHintClass } from "./hints";
import { validatePlantFields, type PlantFormValues } from "./validation";
import styles from "./SolarCRUD.module.css";

/** Propriedades de {@link PlantFields}. */
interface PlantFieldsProps {
  /** Valores atuais dos campos. */
  values: PlantFormValues;
  /** Chamado com os novos valores a cada alteração. */
  onChange: (values: PlantFormValues) => void;
}

/**
 * Campos controlados, reutilizados na criação e na atualização.
 *
 * @param props - Propriedades do componente.
 * @returns Os campos com suas dicas de validação.
 */
export function PlantFields({ values, onChange }: PlantFieldsProps): ReactElement {
  const validation = validatePlantFields(values);
  const setField = (field: keyof PlantFormValues, value: string): void =>
    onChange({ ...values, [field]: value });

  return (
    <>
      <label className={styles.field}>
        <span>Nome</span>
        <input
          type="text"
          required
          maxLength={100}
          value={values.name}
          onChange={(event) => setField("name", event.target.value)}
          placeholder="Ex: Telhado do bloco C"
        />
        <span className={getHintClass(values.name, validation.isNameValid)}>
          Máximo de 100 caracteres ({values.name.trim().length}/100)
        </span>
      </label>

      <label className={styles.field}>
        <span>Potência (kWp)</span>
        <input
          type="number"
          step="any"
          min={0}
          required
          value={values.powerKwp}
          onChange={(event) => setField("powerKwp", event.target.value)}
          placeholder="Ex: 85.5"
        />
        <span className={getHintClass(values.powerKwp, validation.isPowerValid)}>
          Deve ser maior que zero
        </span>
      </label>

      <label className={styles.field}>
        <span>Latitude</span>
        <input
          type="number"
          step="any"
          min={-90}
          max={90}
          required
          value={values.latitude}
          onChange={(event) => setField("latitude", event.target.value)}
          placeholder="Ex: -3.7609842"
        />
        <span className={getHintClass(values.latitude, validation.isLatitudeValid)}>
          Valores entre -90 e 90
        </span>
      </label>

      <label className={styles.field}>
        <span>Longitude</span>
        <input
          type="number"
          step="any"
          min={-180}
          max={180}
          required
          value={values.longitude}
          onChange={(event) => setField("longitude", event.target.value)}
          placeholder="Ex: -38.529663"
        />
        <span className={getHintClass(values.longitude, validation.isLongitudeValid)}>
          Valores entre -180 e 180
        </span>
      </label>
    </>
  );
}
