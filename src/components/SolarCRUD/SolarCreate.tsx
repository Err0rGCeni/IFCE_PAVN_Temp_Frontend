// frontend/src/components/SolarCRUD/SolarCreate.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { PlantFields } from "./PlantFields";
import { ReadingFields } from "./ReadingFields";
import { validatePlantFields, validateReadingFields } from "./validation";
import styles from "./SolarCRUD.module.css";

interface SolarCreateProps {
  entity: "plant" | "reading";
  plants: SolarPlant[];
  readings: GenerationReading[];
  onCreatePlant: (data: Omit<SolarPlant, "id">) => void;
  onCreateReading: (data: Omit<GenerationReading, "id">) => void;
}

export function SolarCreate({
  entity,
  plants,
  readings,
  onCreatePlant,
  onCreateReading,
}: SolarCreateProps): ReactElement {
  const [name, setName] = useState("");
  const [powerKwp, setPowerKwp] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [plantId, setPlantId] = useState("");
  const [readingDate, setReadingDate] = useState("");
  const [energyKwh, setEnergyKwh] = useState("");
  const [notes, setNotes] = useState("");

  const isFormValid =
    entity === "plant"
      ? validatePlantFields(name, powerKwp, latitude, longitude).isFormValid
      : validateReadingFields(
          plants,
          readings,
          plantId,
          readingDate,
          energyKwh,
          notes
        ).isFormValid;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    if (entity === "plant") {
      onCreatePlant({
        name: name.trim(),
        power_kwp: Number(powerKwp),
        latitude: Number(latitude),
        longitude: Number(longitude),
      });
      setName("");
      setPowerKwp("");
      setLatitude("");
      setLongitude("");
    } else {
      onCreateReading({
        solar_plant_id: Number(plantId),
        reading_date: readingDate,
        energy_kwh: Number(energyKwh),
        notes: notes.trim(),
      });
      setPlantId("");
      setReadingDate("");
      setEnergyKwh("");
      setNotes("");
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldsGrid}>
        {entity === "plant" ? (
          <PlantFields
            name={name}
            onNameChange={setName}
            powerKwp={powerKwp}
            onPowerKwpChange={setPowerKwp}
            latitude={latitude}
            onLatitudeChange={setLatitude}
            longitude={longitude}
            onLongitudeChange={setLongitude}
          />
        ) : (
          <ReadingFields
            plants={plants}
            readings={readings}
            plantId={plantId}
            onPlantIdChange={setPlantId}
            readingDate={readingDate}
            onReadingDateChange={setReadingDate}
            energyKwh={energyKwh}
            onEnergyKwhChange={setEnergyKwh}
            notes={notes}
            onNotesChange={setNotes}
          />
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={!isFormValid}
        >
          Salvar Registro
        </button>
      </div>
    </form>
  );
}