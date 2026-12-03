// frontend/src/components/SolarCRUD/PlantFields.tsx
import type { ReactElement } from "react";
import styles from "./SolarCRUD.module.css";

interface PlantFieldsProps {
  name: string;
  onNameChange: (value: string) => void;
  powerKwp: string;
  onPowerKwpChange: (value: string) => void;
  latitude: string;
  onLatitudeChange: (value: string) => void;
  longitude: string;
  onLongitudeChange: (value: string) => void;
}

export function PlantFields({
  name,
  onNameChange,
  powerKwp,
  onPowerKwpChange,
  latitude,
  onLatitudeChange,
  longitude,
  onLongitudeChange,
}: PlantFieldsProps): ReactElement {
  return (
    <>
      <label className={styles.field}>
        <span>Nome</span>
        <input
          type="text"
          required
          minLength={1}
          maxLength={100}
          value={name}
          onChange={(e) => onNameChange(e.target.value)}
          placeholder="Ex: Telhado do bloco C"
        />
      </label>

      <label className={styles.field}>
        <span>Potência (kWp)</span>
        <input
          type="number"
          step="any"
          min={0.0001}
          required
          value={powerKwp}
          onChange={(e) => onPowerKwpChange(e.target.value)}
          placeholder="Ex: 85.5"
        />
      </label>

      <label className={styles.field}>
        <span>Latitude</span>
        <input
          type="number"
          step="any"
          min={-90}
          max={90}
          required
          value={latitude}
          onChange={(e) => onLatitudeChange(e.target.value)}
          placeholder="Ex: -3.7609842"
        />
      </label>

      <label className={styles.field}>
        <span>Longitude</span>
        <input
          type="number"
          step="any"
          min={-180}
          max={180}
          required
          value={longitude}
          onChange={(e) => onLongitudeChange(e.target.value)}
          placeholder="Ex: -38.529663"
        />
      </label>
    </>
  );
}