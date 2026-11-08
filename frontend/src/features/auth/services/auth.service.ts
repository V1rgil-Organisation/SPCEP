import { apiFetch } from '../../../shared/api/apiClient';
import { API_ENDPOINTS } from '../../../config/env';
import type { LoginRequest, LoginResponse } from '../types/auth.types';

export function login(credentials: LoginRequest): Promise<LoginResponse> {
    return apiFetch<LoginResponse>(API_ENDPOINTS.AUTHENTIFICATION_LOGIN, {
        method: 'POST',
        body: credentials,
        authenticated: false,
    });
}
