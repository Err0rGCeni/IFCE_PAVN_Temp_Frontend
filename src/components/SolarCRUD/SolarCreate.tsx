// frontend/src/components/SolarCRUD/SolarCreate.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { PlantFields } from "./PlantFields";
import { ReadingFields } from "./ReadingFields";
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
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [powerKwp, setPowerKwp] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [plantId, setPlantId] = useState("");
  const [readingDate, setReadingDate] = useState("");
  const [energyKwh, setEnergyKwh] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (entity === "plant") {
      const trimmedName = name.trim();
      const parsedPower = Number(powerKwp);

      if (!trimmedName) {
        setError("O nome da instalação não pode conter apenas espaços.");
        return;
      }
      if (parsedPower <= 0) {
        setError("A potência deve ser maior que zero.");
        return;
      }

      onCreatePlant({
        name: trimmedName,
        power_kwp: parsedPower,
        latitude: Number(latitude),
        longitude: Number(longitude),
      });
      setName("");
      setPowerKwp("");
      setLatitude("");
      setLongitude("");
    } else {
      const parsedPlantId = Number(plantId);
      const alreadyExists = readings.some(
        (r) =>
          r.solar_plant_id === parsedPlantId && r.reading_date === readingDate
      );

      if (alreadyExists) {
        setError(
          "Já existe uma leitura registrada para esta instalação nesta data."
        );
        return;
      }

      onCreateReading({
        solar_plant_id: parsedPlantId,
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

      {error && <p className={styles.errorMessage}>{error}</p>}

      <div className={styles.actions}>
        <button type="submit" className={styles.submitButton}>
          Salvar Registro
        </button>
      </div>
    </form>
  );
}