import type {ComponentType} from 'react';

import {
    DashboardPage,
    InstallationsPage,
    ScenariosPage,
    ServerMetricsPage,
    HistoryPage,
    SettingsPage,
    InstallationsDevPage
} from '../pages'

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
        name: 'InstallationsDev',
        path: '/installations-dev',
        component: InstallationsDevPage,
        showInNavigation: false,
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