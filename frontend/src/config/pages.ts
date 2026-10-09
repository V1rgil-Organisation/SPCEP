import type { ComponentType } from 'react';

import DashboardPage from '../pages/DashboardPage.tsx';
import InstallationsPage from '../pages/InstallationsPage.tsx';
import ScenariosPage from '../pages/./ScenariosPage.tsx';
import ServerMetricsPage from '../pages/ServerMetricsPage.tsx';
import HistoryPage from '../pages/HistoryPage.tsx';
import SettingsPage from '../pages/SettingsPage.tsx';

export type PageConfig = {
    name: string;
    path: string;
    component: ComponentType;
    showInNavigation?: boolean;
};

export const PAGES: PageConfig[] = [
    {
        name: 'Dashboard',
        path: '/',
        component: DashboardPage,
    },
    {
        name: 'Installations',
        path: '/installations',
        component: InstallationsPage,
    },
    {
        name: 'Scénarios',
        path: '/scenarios',
        component: ScenariosPage,
    },
    {
        name: 'Mesures serveur',
        path: '/server-metrics',
        component: ServerMetricsPage,
    },
    {
        name: 'Historique',
        path: '/history',
        component: HistoryPage,
    },
    {
        name: 'Paramètres',
        path: '/settings',
        component: SettingsPage,
    },
];