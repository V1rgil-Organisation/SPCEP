const API_BASE_URL = 'http://localhost:8080/api';

export const API_ENDPOINTS = {
    PARAMETER: `${API_BASE_URL}/parameter`,
    INSTALLATIONS: `${API_BASE_URL}/installations`,
    SCENARIOS: `${API_BASE_URL}/scenarios`,
} as const;