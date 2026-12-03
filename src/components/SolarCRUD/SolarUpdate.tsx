// frontend/src/components/SolarCRUD/SolarUpdate.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { PlantFields } from "./PlantFields";
import { ReadingFields } from "./ReadingFields";
import { validatePlantFields, validateReadingFields } from "./validation";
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
  const [targetId, setTargetId] = useState("");

  const [name, setName] = useState("");
  const [powerKwp, setPowerKwp] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");

  const [plantId, setPlantId] = useState("");
  const [readingDate, setReadingDate] = useState("");
  const [energyKwh, setEnergyKwh] = useState("");
  const [notes, setNotes] = useState("");

  const parsedId = Number(targetId);
  const isIdValid =
    targetId.trim() !== "" &&
    Number.isInteger(parsedId) &&
    parsedId >= 1 &&
    (entity === "plant"
      ? plants.some((p) => p.id === parsedId)
      : readings.some((r) => r.id === parsedId));

  const fieldsValid =
    entity === "plant"
      ? validatePlantFields(name, powerKwp, latitude, longitude).isFormValid
      : validateReadingFields(
          plants,
          readings,
          plantId,
          readingDate,
          energyKwh,
          notes,
          isIdValid ? parsedId : undefined
        ).isFormValid;

  const isFormValid = isIdValid && fieldsValid;

  const handleIdChange = (rawId: string) => {
    setTargetId(rawId);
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
    if (!isFormValid) return;

    if (entity === "plant") {
      onUpdatePlant({
        id: parsedId,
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
      onUpdateReading({
        id: parsedId,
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

    setTargetId("");
  };

  const idHintClass =
    targetId === ""
      ? styles.fieldHint
      : isIdValid
        ? styles.hintSuccess
        : styles.hintDanger;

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
          <span className={idHintClass}>
            {targetId === ""
              ? "Informe um ID existente"
              : isIdValid
                ? "Registro encontrado"
                : "ID não encontrado"}
          </span>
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
            readings={readings}
            ignoreReadingId={isIdValid ? parsedId : undefined}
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
          Atualizar Registro
        </button>
      </div>
    </form>
  );
}