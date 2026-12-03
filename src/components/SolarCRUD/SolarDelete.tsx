// frontend/src/components/SolarCRUD/SolarDelete.tsx
import { useState, type FormEvent, type ReactElement } from "react";
import styles from "./SolarCRUD.module.css";

interface SolarDeleteProps {
  entity: "plant" | "reading";
  onDeletePlant: (id: number) => void;
  onDeleteReading: (id: number) => void;
}

export function SolarDelete({
  entity,
  onDeletePlant,
  onDeleteReading,
}: SolarDeleteProps): ReactElement {
  const [targetId, setTargetId] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = Number(targetId);

    if (entity === "plant") {
      onDeletePlant(id);
    } else {
      onDeleteReading(id);
    }

    setTargetId("");
  };

  return (
    <form className={styles.inlineForm} onSubmit={handleSubmit}>
      <label className={styles.inlineField}>
        <span>ID {entity === "plant" ? "da Instalação" : "da Leitura"}</span>
        <input
          type="number"
          required
          min={1}
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
          placeholder="Ex: 1"
        />
      </label>

      <button type="submit" className={styles.submitDanger}>
        Excluir Registro
      </button>
    </form>
  );
}