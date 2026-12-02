export type PageConfig = {
    name: string;
    path: string;
    showInNavigation?: boolean;
};

export const ROUTES = {
    LOGIN: '/login',
    PRESENTATION: '/presentation',
    DASHBOARD: '/',
    INSTALLATIONS: '/installations',
    SCENARIOS: '/scenarios',
} as const;

export const PAGES: PageConfig[] = [
    {name: 'Dashboard', path: ROUTES.DASHBOARD},
    {name: 'Installations', path: ROUTES.INSTALLATIONS},
    {name: 'Scénarios', path: ROUTES.SCENARIOS},
];
