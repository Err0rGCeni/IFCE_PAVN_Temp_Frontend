// frontend/src/components/SolarRadiationPanel/SolarRadiationPanel.tsx
/**
 * Radiação solar (Open-Meteo) ao lado da geração registrada.
 *
 * @packageDocumentation
 */

import { useState, type ReactElement } from "react";

import { MESSAGES } from "../../constants/messages";
import { useSolarRadiation } from "../../hooks/useSolarRadiation";
import type { GenerationReading, SolarPlant } from "../../types/solar";
import { formatDate } from "../../utils/format";
import styles from "./SolarRadiationPanel.module.css";

/** Opções de período, em dias anteriores a hoje. */
const PERIOD_OPTIONS: readonly number[] = [7, 15, 30];

/** Propriedades de {@link SolarRadiationPanel}. */
interface SolarRadiationPanelProps {
  /** Instalações carregadas da API. */
  plants: SolarPlant[];
  /** Leituras carregadas da API. */
  readings: GenerationReading[];
}

/**
 * Permite escolher instalação e período e cruza os dados por data.
 *
 * @param props - Propriedades do componente.
 * @returns O painel.
 */
export function SolarRadiationPanel({
  plants,
  readings,
}: SolarRadiationPanelProps): ReactElement {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [pastDays, setPastDays] = useState(7);

  // Sem escolha, ou se a escolhida foi excluída, usa a primeira.
  const plant = plants.find((item) => item.id === selectedId) ?? plants[0];
  const { radiation, error, isLoading, retry } = useSolarRadiation(plant, pastDays);
  const text = MESSAGES.radiation;

  const energyByDate = new Map(
    readings
      .filter((reading) => reading.solar_plant_id === plant?.id)
      .map((reading) => [reading.reading_date, reading.energy_kwh]),
  );

  const display = (value: number | null | undefined): string | number =>
    value ?? text.noValue;

  return (
    <section className={styles.panel} aria-label={text.title}>
      <h2 className={styles.title}>{text.title}</h2>

      {!plant ? (
        <p className={styles.message}>{text.noPlants}</p>
      ) : (
        <>
          <div className={styles.controls}>
            <label className={styles.control}>
              {text.plantLabel}
              <select
                value={plant.id}
                onChange={(event) => setSelectedId(Number(event.target.value))}
              >
                {plants.map((item) => (
                  <option key={item.id} value={item.id}>
                    #{item.id} - {item.name}
                  </option>
                ))}
              </select>
            </label>

            <label className={styles.control}>
              {text.periodLabel}
              <select
                value={pastDays}
                onChange={(event) => setPastDays(Number(event.target.value))}
              >
                {PERIOD_OPTIONS.map((days) => (
                  <option key={days} value={days}>
                    {text.periodOption(days)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {isLoading && (
            <p className={styles.message} role="status">
              {text.loading}
            </p>
          )}

          {error && (
            <div role="alert">
              <p className={styles.error}>{error}</p>
              <button type="button" onClick={retry}>
                {text.retry}
              </button>
            </div>
          )}

          {radiation && (
            <>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">{text.columns.day}</th>
                      <th scope="col">{text.columns.radiation}</th>
                      <th scope="col">{text.columns.sunshine}</th>
                      <th scope="col">{text.columns.energy}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {radiation.days.map((item) => (
                      <tr key={item.day}>
                        <th scope="row">{formatDate(item.day)}</th>
                        <td>{display(item.radiation_kwh_m2)}</td>
                        <td>{display(item.sunshine_hours)}</td>
                        <td>{display(energyByDate.get(item.day))}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.message}>{text.footnote}</p>
            </>
          )}
        </>
      )}
    </section>
  );
}
