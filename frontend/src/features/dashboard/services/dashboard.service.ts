import {apiFetch} from '../../../shared/api/apiClient';

export async function getDashboardOptions(endpoint: string): Promise<Array<{ id: number; name: string }>> {
    return apiFetch<Array<{ id: number; name: string }>>(endpoint);
}
