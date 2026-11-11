import type { Period } from '../types/scenario.types';
import { API_ENDPOINTS } from '../../../config/api';
import { apiFetch } from '../../../api/apiClient';

export async function getScenarioPeriods(scenarioId : number): Promise<Period[]> {
    return apiFetch<Period[]>(API_ENDPOINTS.scenarioPeriods(scenarioId))
}

export async function savePeriod(scenarioId : number, period: Period): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.SCENARIOS + '/' + scenarioId + '/periods/' + period.id, {
        method: 'PUT',
        body: period,
    });
}

export async function savePeriods(scenarioId: number, periods: Period[]): Promise<void> {
    await Promise.all(
        periods.map(period => savePeriod(scenarioId, period))
    );
}