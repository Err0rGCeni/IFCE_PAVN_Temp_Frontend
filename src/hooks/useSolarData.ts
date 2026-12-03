// frontend/src/hooks/useSolarData.ts
/**
 * Estado das instalações e leituras, sincronizado com a API.
 *
 * @module hooks/useSolarData
 */

import { useCallback, useEffect, useState } from "react";

import {
  createGenerationReading,
  deleteGenerationReading,
  listGenerationReadings,
  updateGenerationReading,
} from "../services/generationReadings";
import { getErrorMessage } from "../services/http";
import {
  createSolarPlant,
  deleteSolarPlant,
  listSolarPlants,
  updateSolarPlant,
} from "../services/solarPlants";
import type {
  GenerationReading,
  GenerationReadingCreate,
  GenerationReadingUpdate,
  SolarPlant,
  SolarPlantCreate,
  SolarPlantUpdate,
} from "../types/solar";

/** Aviso sobre a última operação. */
export interface Feedback {
  kind: "success" | "error";
  message: string;
}

/** Retorno do hook {@link useSolarData}. */
export interface UseSolarDataResult {
  plants: SolarPlant[];
  readings: GenerationReading[];
  /** `true` durante a primeira carga ou uma nova tentativa. */
  isLoading: boolean;
  /** Falha ao carregar as listas; `null` se deu certo. */
  loadError: string | null;
  feedback: Feedback | null;
  reload: () => Promise<void>;
  /** Cada ação resolve `true` em caso de sucesso e nunca lança. */
  createPlant: (data: SolarPlantCreate) => Promise<boolean>;
  updatePlant: (id: number, data: SolarPlantUpdate) => Promise<boolean>;
  deletePlant: (id: number) => Promise<boolean>;
  createReading: (data: GenerationReadingCreate) => Promise<boolean>;
  updateReading: (id: number, data: GenerationReadingUpdate) => Promise<boolean>;
  deleteReading: (id: number) => Promise<boolean>;
}

/**
 * Carrega os dados ao montar e recarrega após cada alteração, de modo que
 * a tela reflita o banco (inclusive a exclusão em cascata).
 *
 * @returns Dados, estados e ações do CRUD.
 */
export function useSolarData(): UseSolarDataResult {
  const [plants, setPlants] = useState<SolarPlant[]>([]);
  const [readings, setReadings] = useState<GenerationReading[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const refresh = useCallback(async (): Promise<void> => {
    try {
      const [nextPlants, nextReadings] = await Promise.all([
        listSolarPlants(),
        listGenerationReadings(),
      ]);
      setPlants(nextPlants);
      setReadings(nextReadings);
      setLoadError(null);
    } catch (error) {
      setLoadError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    // O estado só muda depois das respostas (assíncrono).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
  }, [refresh]);

  const reload = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    await refresh();
  }, [refresh]);

  const mutate = async (
    action: () => Promise<unknown>,
    successMessage: string,
  ): Promise<boolean> => {
    setFeedback(null);
    try {
      await action();
      setFeedback({ kind: "success", message: successMessage });
      return true;
    } catch (error) {
      setFeedback({ kind: "error", message: getErrorMessage(error) });
      return false;
    } finally {
      // Também após erro: um 404 indica que a lista está desatualizada.
      await refresh();
    }
  };

  return {
    plants,
    readings,
    isLoading,
    loadError,
    feedback,
    reload,
    createPlant: (data) => mutate(() => createSolarPlant(data), "Instalação cadastrada."),
    updatePlant: (id, data) =>
      mutate(() => updateSolarPlant(id, data), "Instalação atualizada."),
    deletePlant: (id) => mutate(() => deleteSolarPlant(id), "Instalação excluída."),
    createReading: (data) =>
      mutate(() => createGenerationReading(data), "Leitura registrada."),
    updateReading: (id, data) =>
      mutate(() => updateGenerationReading(id, data), "Leitura atualizada."),
    deleteReading: (id) => mutate(() => deleteGenerationReading(id), "Leitura excluída."),
  };
}
