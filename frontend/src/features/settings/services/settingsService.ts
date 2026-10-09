import type {SettingsParameters} from '../types/settings.types';
import {API_ENDPOINTS} from '../../../config/api';

type SettingsApiResponse = {
    latitude?: number | string | null;
    longitude?: number | string | null;
};

export async function getSettings(): Promise<SettingsApiResponse> {
    const response = await fetch(API_ENDPOINTS.PARAMETER);

    if (!response.ok) {
        throw new Error('Impossible de charger les paramètres.');
    }

    return await response.json() as SettingsApiResponse;
}

export async function saveSettings(settings: SettingsParameters,): Promise<void> {
    const response = await fetch(API_ENDPOINTS.PARAMETER, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
    });

    if (!response.ok) {
        throw new Error('Impossible de sauvegarder les paramètres.');
    }
}