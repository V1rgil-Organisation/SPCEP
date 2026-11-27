import type { Weather } from '../types/scenario.types';
import { API_ENDPOINTS } from '../../../config/env';
import { apiFetch } from '../../../shared/api/apiClient';

export async function getWeathers(): Promise<Weather[]> {
    return apiFetch<Weather[]>(API_ENDPOINTS.WEATHER);
}