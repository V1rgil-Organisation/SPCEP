import {useMemo} from 'react';
import {ListStatsGrid} from '../../../shared/components/list-stats-grid';
import type {DashboardChartPoint} from '../types/dashboard.types';

export default function DashboardStats({current}: { current: DashboardChartPoint }) {
    const energyDirection: 'up' | 'down' | 'equal' = current.solar === current.server
        ? 'equal'
        : current.solar > current.server ? 'up' : 'down';

    const stats = useMemo(() => [
        {title: 'Production solaire', value: current.solar.toFixed(2), unit: 'W'},
        {title: 'Consommation serveur', value: current.server.toFixed(2), unit: 'W'},
        {title: 'Batterie', value: current.battery.toFixed(2), unit: '%', progress: true},
        {
            title: 'Bilan énergétique',
            value: (current.solar - current.server).toFixed(2),
            unit: 'W',
            direction: energyDirection,
        },
        {title: 'Temps restant', value: '14h 30', unit: ''},
    ], [current, energyDirection]);

    return <ListStatsGrid stats={stats}/>;
}
