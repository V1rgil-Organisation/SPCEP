import type { Installation } from '../types/installation.types';
import {API_ENDPOINTS} from '../../../config/env';
import { apiFetch } from '../../../shared/api/apiClient';

export async function getInstallations(): Promise<Installation[]> {
    return apiFetch<Installation[]>(API_ENDPOINTS.INSTALLATIONS);
}