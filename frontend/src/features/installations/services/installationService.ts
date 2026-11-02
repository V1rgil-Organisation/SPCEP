import type { Installation } from '../types/installation.types';
import {API_ENDPOINTS} from '../../../config/api';

export async function getInstallations(): Promise<Installation[]> {
    const response = await fetch(`${API_ENDPOINTS.INSTALLATIONS}`);

    if (!response.ok) {
        throw new Error(
            `Erreur HTTP ${response.status} lors du chargement des installations`
        );
    }

    return response.json() as Promise<Installation[]>;
}