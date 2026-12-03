// frontend/src/components/SolarPlantCard/SolarPlantCard.tsx
/**
 * Card de uma instalação solar e suas leituras associadas (1:N).
 *
 * @module SolarPlantCard
 */

import type { ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { GenerationReadingList } from "../GenerationReadingList";
import styles from "./SolarPlantCard.module.css";

interface SolarPlantCardProps {
  plant: SolarPlant;
  readings: GenerationReading[];
}

export function SolarPlantCard({
  plant,
  readings,
}: SolarPlantCardProps): ReactElement {
  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div>
          <h3 className={styles.title}>{plant.name}</h3>
          <span className={styles.coords}>
            Lat: {plant.latitude} | Lon: {plant.longitude}
          </span>
        </div>
        <span className={styles.badge}>{plant.power_kwp} kWp</span>
      </header>

      <section className={styles.readingsSection}>
        <h4 className={styles.subtitle}>
          Leituras de Geração ({readings.length})
        </h4>
        <GenerationReadingList readings={readings} />
      </section>

      <span>        
        <p>ID: {plant.id}</p>
      </span>

    </article>
  );
}