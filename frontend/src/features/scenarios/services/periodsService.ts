import type { Period } from '../types/scenario.types';
import { API_ENDPOINTS } from '../../../config/api';
import { apiFetch } from '../../../api/apiClient';

export async function getScenarioPeriods(scenarioId : number): Promise<Period[]> {
    return apiFetch<Period[]>(API_ENDPOINTS.scenarioPeriods(scenarioId))
}

// export async function saveScenario(period: Period): Promise<void> {
//     await apiFetch<void>(API_ENDPOINTS.SCENARIOS + '/' + scenario.id, {
//         method: 'PUT',
//         body: scenario,
//     });
// }