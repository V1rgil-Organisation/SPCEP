export type PageConfig = {
    name: string;
    path: string;
    showInNavigation?: boolean;
};

export const ROUTES = {
    LOGIN: '/login',
    DASHBOARD: '/',
    INSTALLATIONS: '/installations',
    SCENARIOS: '/scenarios',
    SERVER_METRICS: '/server-metrics',
    SETTINGS: '/settings',
} as const;

export const PAGES: PageConfig[] = [
    {name: 'Dashboard', path: ROUTES.DASHBOARD},
    {name: 'Installations', path: ROUTES.INSTALLATIONS},
    {name: 'Scénarios', path: ROUTES.SCENARIOS},
    {name: 'Mesures serveur', path: ROUTES.SERVER_METRICS},
    {name: 'Paramètres', path: ROUTES.SETTINGS},
];
