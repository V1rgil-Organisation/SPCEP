import {ListStatsGrid} from '@/shared/components/list-stats-grid';
import type {DashboardChartPoint} from './dashboard.types';

export default function DashboardStats({current}: {current: DashboardChartPoint}) {
    const balance = current.solar - current.server;
    const direction = balance === 0 ? 'equal' : balance > 0 ? 'up' : 'down';

    return (
        <ListStatsGrid
            stats={[
                {title: 'Production solaire', value: current.solar.toFixed(2), unit: 'W'},
                {title: 'Consommation serveur', value: current.server.toFixed(2), unit: 'W'},
                {title: 'Batterie', value: current.battery.toFixed(2), unit: '%', progress: true},
                {title: 'Bilan énergétique', value: balance.toFixed(2), unit: 'W', direction},
                {title: 'Temps restant', value: '14h 30', unit: ''},
            ]}
        />
    );
}