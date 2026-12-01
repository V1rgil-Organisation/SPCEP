import type { NewScenario, Scenario } from '../types/scenario.types';
import {API_ENDPOINTS} from '../../../config/env';
import { apiFetch } from '../../../shared/api/apiClient';

export async function getScenarios(): Promise<Scenario[]> {
    return apiFetch<Scenario[]>(API_ENDPOINTS.SCENARIOS);
}

export async function addScenario(scenario: NewScenario): Promise<Scenario> {
    return apiFetch<Scenario>(API_ENDPOINTS.SCENARIOS, {
        method: 'POST',
        body: scenario,
    });
}

export async function deleteScenario(scenarioId: number): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.SCENARIOS + '/' + scenarioId, {
        method: 'DELETE',
    });
}

export async function saveScenario(scenario: Scenario): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.SCENARIOS + '/' + scenario.id, {
        method: 'PUT',
        body: scenario,
    });
}