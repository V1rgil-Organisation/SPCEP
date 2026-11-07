import { useCallback, useState } from 'react';
import { useAsyncData } from "../../../shared/hook/useAsyncData.ts";
import { getScenarioPeriods } from "../services/periodsService";

export function useScenarioPeriods(scenarioId: number | null) {
    const fetchPeriods = useCallback(
        () => {
            if (scenarioId === null) {
                return Promise.resolve([]);
            }

            return getScenarioPeriods(scenarioId);
        },
        [scenarioId]
    );

    return useAsyncData(
        fetchPeriods,
        "Impossible de récupérer les périodes du scénario."
    );
}