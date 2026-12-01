import type { Period } from '../types/scenario.types';
import { API_ENDPOINTS } from '../../../config/env';
import { apiFetch } from '../../../shared/api/apiClient';

export async function getScenarioPeriods(scenarioId : number): Promise<Period[]> {
    return apiFetch<Period[]>(API_ENDPOINTS.scenarioPeriods(scenarioId))
}

export async function savePeriod(scenarioId : number, period: Period): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.scenarioPeriod(scenarioId,period.id), {
        method: 'PUT',
        body: period,
    });
}

export async function addPeriod(scenarioId : number, period: Omit<Period, 'id'>): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.scenarioPeriods(scenarioId), {
        method: 'POST',
        body: period,
    });
}

export async function deletePeriod(scenarioId : number, periodId: number): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.scenarioPeriod(scenarioId, periodId), {
        method: 'DELETE'
    });
}

export async function savePeriods(scenarioId: number, periods: Period[]): Promise<void> {
    await Promise.all(
        periods.map(period => savePeriod(scenarioId, period))
    );
}