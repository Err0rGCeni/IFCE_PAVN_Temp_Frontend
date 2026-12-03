// frontend/src/pages/Home/Home.tsx
/**
 * Página inicial com editor CRUD, listagem de instalações e área de gráficos.
 *
 * @module Home
 */

import { useState, type ReactElement } from "react";
import { SolarCRUD } from "../../components/SolarCRUD";
import { SolarPlantCard } from "../../components/SolarPlantCard";
import {
  MOCK_SOLAR_PLANTS,
  MOCK_GENERATION_READINGS,
} from "../../mocks/solarData";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import styles from "./Home.module.css";

export function Home(): ReactElement {
  const [plants, setPlants] = useState<SolarPlant[]>(MOCK_SOLAR_PLANTS);
  const [readings, setReadings] = useState<GenerationReading[]>(
    MOCK_GENERATION_READINGS
  );

  // Handlers de solar_plant (futuras chamadas à API)
  const handleCreatePlant = (data: Omit<SolarPlant, "id">) => {
    const nextId =
      plants.length > 0 ? Math.max(...plants.map((p) => p.id)) + 1 : 1;
    setPlants((prev) => [...prev, { id: nextId, ...data }]);
  };

  const handleUpdatePlant = (updated: SolarPlant) => {
    setPlants((prev) =>
      prev.map((plant) => (plant.id === updated.id ? updated : plant))
    );
  };

  const handleDeletePlant = (id: number) => {
    setPlants((prev) => prev.filter((plant) => plant.id !== id));
    setReadings((prev) =>
      prev.filter((reading) => reading.solar_plant_id !== id)
    );
  };

  // Handlers de generation_reading (futuras chamadas à API)
  const handleCreateReading = (data: Omit<GenerationReading, "id">) => {
    const nextId =
      readings.length > 0 ? Math.max(...readings.map((r) => r.id)) + 1 : 101;
    setReadings((prev) => [...prev, { id: nextId, ...data }]);
  };

  const handleUpdateReading = (updated: GenerationReading) => {
    setReadings((prev) =>
      prev.map((reading) => (reading.id === updated.id ? updated : reading))
    );
  };

  const handleDeleteReading = (id: number) => {
    setReadings((prev) => prev.filter((reading) => reading.id !== id));
  };

  return (
    <div className={styles.container}>
      {/* Campo superior: Editor CRUD */}
      <SolarCRUD
        plants={plants}
        readings={readings}
        onCreatePlant={handleCreatePlant}
        onUpdatePlant={handleUpdatePlant}
        onDeletePlant={handleDeletePlant}
        onCreateReading={handleCreateReading}
        onUpdateReading={handleUpdateReading}
        onDeleteReading={handleDeleteReading}
      />

      {/* Campo intermediário: Listagem de instalações (1:N com leituras) */}
      <section className={styles.plantsSection} aria-label="Instalações Solares">
        <h2 className={styles.sectionTitle}>Instalações Solares</h2>
        <div className={styles.plantsGrid}>
          {plants.map((plant) => {
            const plantReadings = readings.filter(
              (reading) => reading.solar_plant_id === plant.id
            );

            return (
              <SolarPlantCard
                key={plant.id}
                plant={plant}
                readings={plantReadings}
              />
            );
          })}
        </div>
      </section>

      {/* Campo inferior: Placeholder para gráficos */}
      <section className={styles.chartsPlaceholder} aria-label="Gráficos">
        TODO
      </section>
    </div>
  );
}