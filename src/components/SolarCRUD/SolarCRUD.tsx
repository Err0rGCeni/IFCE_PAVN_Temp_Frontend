// frontend/src/components/SolarCRUD/SolarCRUD.tsx
/**
 * Painel unificado de operações CRUD para instalações solares e leituras.
 *
 * @module SolarCRUD
 */

import { useState, type ReactElement } from "react";
import type { SolarPlant, GenerationReading } from "../../types/solar";
import { SolarCreate } from "./SolarCreate";
import { SolarRead } from "./SolarRead";
import { SolarUpdate } from "./SolarUpdate";
import { SolarDelete } from "./SolarDelete";
import styles from "./SolarCRUD.module.css";

type EntityType = "plant" | "reading";
type CrudOperation = "create" | "read" | "update" | "delete";

interface SolarCRUDProps {
  plants: SolarPlant[];
  readings: GenerationReading[];
  onCreatePlant: (data: Omit<SolarPlant, "id">) => void;
  onUpdatePlant: (plant: SolarPlant) => void;
  onDeletePlant: (id: number) => void;
  onCreateReading: (data: Omit<GenerationReading, "id">) => void;
  onUpdateReading: (reading: GenerationReading) => void;
  onDeleteReading: (id: number) => void;
}

export function SolarCRUD({
  plants,
  readings,
  onCreatePlant,
  onUpdatePlant,
  onDeletePlant,
  onCreateReading,
  onUpdateReading,
  onDeleteReading,
}: SolarCRUDProps): ReactElement {
  const [entity, setEntity] = useState<EntityType>("plant");
  const [operation, setOperation] = useState<CrudOperation>("create");

  return (
    <section className={styles.crud} aria-label="Gerenciamento CRUD Solar">
      <header className={styles.header}>
        <h2 className={styles.title}>Gerenciar Registros</h2>

        <div className={styles.controls}>
          <div className={styles.tabGroup} role="group" aria-label="Entidade">
            <button
              type="button"
              className={entity === "plant" ? styles.tabActive : styles.tab}
              onClick={() => setEntity("plant")}
            >
              Instalação
            </button>
            <button
              type="button"
              className={entity === "reading" ? styles.tabActive : styles.tab}
              onClick={() => setEntity("reading")}
            >
              Leitura
            </button>
          </div>

          <div className={styles.tabGroup} role="group" aria-label="Operação CRUD">
            <button
              type="button"
              className={operation === "create" ? styles.tabActive : styles.tab}
              onClick={() => setOperation("create")}
            >
              Criar
            </button>
            <button
              type="button"
              className={operation === "read" ? styles.tabActive : styles.tab}
              onClick={() => setOperation("read")}
            >
              Consultar
            </button>
            <button
              type="button"
              className={operation === "update" ? styles.tabActive : styles.tab}
              onClick={() => setOperation("update")}
            >
              Atualizar
            </button>
            <button
              type="button"
              className={operation === "delete" ? styles.tabDanger : styles.tab}
              onClick={() => setOperation("delete")}
            >
              Deletar
            </button>
          </div>
        </div>
      </header>

      {operation === "create" && (
        <SolarCreate
          entity={entity}
          plants={plants}
          readings={readings}
          onCreatePlant={onCreatePlant}
          onCreateReading={onCreateReading}
        />
      )}

      {operation === "read" && (
        <SolarRead entity={entity} plants={plants} readings={readings} />
      )}

      {operation === "update" && (
        <SolarUpdate
          entity={entity}
          plants={plants}
          readings={readings}
          onUpdatePlant={onUpdatePlant}
          onUpdateReading={onUpdateReading}
        />
      )}

      {operation === "delete" && (
        <SolarDelete
          entity={entity}
          onDeletePlant={onDeletePlant}
          onDeleteReading={onDeleteReading}
        />
      )}
    </section>
  );
}