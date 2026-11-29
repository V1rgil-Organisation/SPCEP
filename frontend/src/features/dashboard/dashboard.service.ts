import {apiFetch} from '@/shared/api/apiClient';
import type {DashboardOption} from './dashboard.types';

export function getDashboardOptions(endpoint: string) {
    return apiFetch<DashboardOption[]>(endpoint);
}