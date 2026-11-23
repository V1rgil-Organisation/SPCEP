import type {SettingsParameters} from '../types/settings.types';
import {API_ENDPOINTS} from '../../../config/env';
import {apiFetch} from '../../../shared/api/apiClient';

type SettingsApiResponse = {
    latitude?: number | string | null;
    longitude?: number | string | null;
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