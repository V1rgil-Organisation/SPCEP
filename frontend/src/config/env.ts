const API_BASE_URL = import.meta.env.VITE_API_URL;

export const API_ENDPOINTS = {
    PARAMETER: `${API_BASE_URL}/parameter`,
    INSTALLATIONS: `${API_BASE_URL}/installations`,
    SCENARIOS: `${API_BASE_URL}/scenarios`,
    APIMETEO: `${API_BASE_URL}/apimeteo`,
    BATTERY_TYPES: `${API_BASE_URL}/battery-types`,
    PANEL_TYPES: `${API_BASE_URL}/panel-types`,
    AUTHENTIFICATION_LOGIN: `${API_BASE_URL}/auth/login`,

<<<<<<< HEAD
    installationPanels: (installationId: number) =>
        `${API_BASE_URL}/installations/${installationId}/panels`,

    installationBatteries: (installationId: number) =>
        `${API_BASE_URL}/installations/${installationId}/batteries`,

    scenarioPeriods: (scenarioId: number) =>
        `${API_BASE_URL}/scenarios/${scenarioId}/periods`,

    scenarioPeriod: (scenarioId: number, periodId: number) =>
        `${API_BASE_URL}/scenarios/${scenarioId}/periods/${periodId}`,
=======
    installationPanels: (installationId: number) => `${API_BASE_URL}/installations/${installationId}/panels`,
    installationBatteries: (installationId: number) => `${API_BASE_URL}/installations/${installationId}/batteries`,
>>>>>>> 99-accueil-correction-de-laffichage-du-graphique
} as const;