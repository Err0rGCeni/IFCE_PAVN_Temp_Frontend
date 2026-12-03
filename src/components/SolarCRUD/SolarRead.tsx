// frontend/src/components/SolarCRUD/SolarRead.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import styles from "./SolarCRUD.module.css";

interface SolarReadProps {
  entity: "plant" | "reading";
  plants: SolarPlant[];
  readings: GenerationReading[];
}

export function SolarRead({
  entity,
  plants,
  readings,
}: SolarReadProps): ReactElement {
  const [searchId, setSearchId] = useState("");
  const [submittedId, setSubmittedId] = useState<number | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedId(Number(searchId));
  };

  const foundPlant =
    entity === "plant" && submittedId !== null
      ? plants.find((p) => p.id === submittedId)
      : undefined;

  const foundReading =
    entity === "reading" && submittedId !== null
      ? readings.find((r) => r.id === submittedId)
      : undefined;

  return (
    <div className={styles.wrapper}>
      <form className={styles.inlineForm} onSubmit={handleSubmit}>
        <label className={styles.inlineField}>
          <span>Consultar ID {entity === "plant" ? "da Instalação" : "da Leitura"}</span>
          <input
            type="number"
            required
            min={1}
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Ex: 1"
          />
        </label>

        <button type="submit" className={styles.submitButton}>
          Buscar
        </button>
      </form>

      {submittedId !== null && (
        <div className={styles.resultBox}>
          {entity === "plant" && foundPlant && (
            <p className={styles.resultText}>
              <strong>#{foundPlant.id} — {foundPlant.name}</strong> |{" "}
              {foundPlant.power_kwp} kWp | Lat: {foundPlant.latitude}, Lon:{" "}
              {foundPlant.longitude}
            </p>
          )}

          {entity === "reading" && foundReading && (
            <p className={styles.resultText}>
              <strong>#{foundReading.id}</strong> (Usina #{foundReading.solar_plant_id}) |{" "}
              {foundReading.reading_date} | <strong>{foundReading.energy_kwh} kWh</strong>
              {foundReading.notes ? ` — ${foundReading.notes}` : ""}
            </p>
          )}

          {!foundPlant && !foundReading && (
            <p className={styles.notFound}>
              Nenhum registro encontrado com ID #{submittedId}.
            </p>
          )}
        </div>
      )}
    </div>
  );
}