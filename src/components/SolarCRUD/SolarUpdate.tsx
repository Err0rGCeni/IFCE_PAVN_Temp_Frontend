// frontend/src/components/SolarCRUD/SolarUpdate.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { PlantFields } from "./PlantFields";
import { ReadingFields } from "./ReadingFields";
import styles from "./SolarCRUD.module.css";

interface SolarUpdateProps {
  entity: "plant" | "reading";
  plants: SolarPlant[];
  readings: GenerationReading[];
  onUpdatePlant: (plant: SolarPlant) => void;
  onUpdateReading: (reading: GenerationReading) => void;
}

export function SolarUpdate({
  entity,
  plants,
  readings,
  onUpdatePlant,
  onUpdateReading,
}: SolarUpdateProps): ReactElement {
  const [error, setError] = useState<string | null>(null);
  const [targetId, setTargetId] = useState("");

  const [name, setName] = useState("");
  const [powerKwp, setPowerKwp] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [plantId, setPlantId] = useState("");
  const [readingDate, setReadingDate] = useState("");
  const [energyKwh, setEnergyKwh] = useState("");
  const [notes, setNotes] = useState("");

  const handleIdChange = (rawId: string) => {
    setTargetId(rawId);
    setError(null);
    const id = Number(rawId);
    if (!id) return;

    if (entity === "plant") {
      const existing = plants.find((p) => p.id === id);
      if (existing) {
        setName(existing.name);
        setPowerKwp(String(existing.power_kwp));
        setLatitude(String(existing.latitude));
        setLongitude(String(existing.longitude));
      }
    } else {
      const existing = readings.find((r) => r.id === id);
      if (existing) {
        setPlantId(String(existing.solar_plant_id));
        setReadingDate(existing.reading_date);
        setEnergyKwh(String(existing.energy_kwh));
        setNotes(existing.notes);
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsedId = Number(targetId);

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

      onUpdatePlant({
        id: parsedId,
        name: trimmedName,
        power_kwp: parsedPower,
        latitude: Number(latitude),
        longitude: Number(longitude),
      });
    } else {
      const parsedPlantId = Number(plantId);
      const duplicate = readings.some(
        (r) =>
          r.id !== parsedId &&
          r.solar_plant_id === parsedPlantId &&
          r.reading_date === readingDate
      );

      if (duplicate) {
        setError(
          "Já existe outra leitura para esta instalação nesta data."
        );
        return;
      }

      onUpdateReading({
        id: parsedId,
        solar_plant_id: parsedPlantId,
        reading_date: readingDate,
        energy_kwh: Number(energyKwh),
        notes: notes.trim(),
      });
    }

    setTargetId("");
    setName("");
    setPowerKwp("");
    setLatitude("");
    setLongitude("");
    setPlantId("");
    setReadingDate("");
    setEnergyKwh("");
    setNotes("");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <span>ID {entity === "plant" ? "da Instalação" : "da Leitura"}</span>
          <input
            type="number"
            required
            min={1}
            value={targetId}
            onChange={(e) => handleIdChange(e.target.value)}
            placeholder="Ex: 1"
          />
        </label>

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
          Atualizar Registro
        </button>
      </div>
    </form>
  );
}