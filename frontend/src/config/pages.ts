import type { ComponentType } from 'react';

import Dashboard from '../pages/Dashboard';
import Installations from '../pages/Installations';
import Scenarios from '../pages/Scenarios';
import ServerMetrics from '../pages/ServerMetrics';
import History from '../pages/History';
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
        component: Dashboard,
    },
    {
        name: 'Installations',
        path: '/installations',
        component: Installations,
    },
    {
        name: 'Scénarios',
        path: '/scenarios',
        component: Scenarios,
    },
    {
        name: 'Mesures serveur',
        path: '/server-metrics',
        component: ServerMetrics,
    },
    {
        name: 'Historique',
        path: '/history',
        component: History,
    },
    {
        name: 'Paramètres',
        path: '/settings',
        component: SettingsPage,
    },
];