// frontend/src/components/GenerationReadingList/GenerationReadingList.tsx
/**
 * Lista de leituras de geração energética de uma instalação solar.
 *
 * @module GenerationReadingList
 */

import type { ReactElement } from "react";
import type { GenerationReading } from "../../types/solar";
import styles from "./GenerationReadingList.module.css";

interface GenerationReadingListProps {
  readings: GenerationReading[];
}

export function GenerationReadingList({
  readings,
}: GenerationReadingListProps): ReactElement {
  if (readings.length === 0) {
    return <p className={styles.empty}>Nenhuma leitura registrada.</p>;
  }

  return (
    <ul className={styles.list}>
      {readings.map((reading) => (
        <li key={reading.id} className={styles.item}>
          <div className={styles.row}>
            <span className={styles.date}>{reading.reading_date}</span>
            <strong className={styles.energy}>{reading.energy_kwh} kWh</strong>
          </div>
          {reading.notes && <p className={styles.notes}>{reading.notes}</p>}
        </li>
      ))}
    </ul>
  );
}