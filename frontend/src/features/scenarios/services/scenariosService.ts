import type { Scenario } from '../types/scenario.types';
import { API_ENDPOINTS } from '../../../config/api';

type ScenariosApiResponse = {
    id?: number | string | null;
    name?: number | string | null;
    description?: number | string | null;
    date_start?: number | string | null;
    userId?: number | string | null;
};

export async function getScenarios(): Promise<ScenariosApiResponse> {
    const response = await fetch(API_ENDPOINTS.SCENARIOS);

    if (!response.ok) {
        throw new Error('Impossible de charger les paramètres.');
    }

    return await response.json() as ScenariosApiResponse;
}

export async function saveScenarios(scenarios: Scenario,): Promise<void> {
    const response = await fetch(API_ENDPOINTS.SCENARIOS, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(scenarios),
    });

    if (!response.ok) {
        throw new Error('Impossible de sauvegarder les paramètres.');
    }
}