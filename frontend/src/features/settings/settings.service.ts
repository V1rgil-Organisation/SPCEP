import type {SettingsParameters} from './settings.types.ts';
import {API_ENDPOINTS} from '@/config/env.ts';
import {apiFetch} from '@/shared/api/apiClient.ts';

type SettingsApiResponse = {
    latitude: number | string;
    longitude: number | string;
    connectionCost: number | string;
    idle: number | string;
};

export async function getSettings(): Promise<SettingsApiResponse> {
    return apiFetch<SettingsApiResponse>(API_ENDPOINTS.PARAMETER);
}

export async function saveSettings(settings: SettingsParameters,): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.PARAMETER, {
        method: 'PUT',
        body: settings,
    });
}