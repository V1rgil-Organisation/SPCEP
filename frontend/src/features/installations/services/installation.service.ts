import type { Installation, NewInstallation } from '../types/installation.types';
import {API_ENDPOINTS} from '../../../config/env';
import { apiFetch } from '../../../shared/api/apiClient';

export async function getInstallations(): Promise<Installation[]> {
    return apiFetch<Installation[]>(API_ENDPOINTS.INSTALLATIONS);
}

export async function addInstallation(installation: NewInstallation): Promise<Installation> {
    return apiFetch<Installation>(API_ENDPOINTS.INSTALLATIONS, {
        method: 'POST',
        body: installation,
    });
}

export async function deleteInstallation(installationId: number): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.INSTALLATIONS + '/' + installationId, {
        method: 'DELETE',
    });
}

export async function saveInstallation(installation: Installation): Promise<void> {
    await apiFetch<void>(API_ENDPOINTS.INSTALLATIONS + '/' + installation.id, {
        method: 'PUT',
        body: installation,
    });
}
