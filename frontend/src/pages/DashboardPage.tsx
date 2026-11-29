import {useState} from 'react';
import {DashboardFilters, DashboardStats, useDashboardFilters} from '@/features/dashboard';
import type {DashboardChartPoint} from '@/features/dashboard';
import BarChart from '@/shared/components/chart/BarChart';

export default function DashboardPage() {
    const {installations, scenarios, serverLoad, setServerLoad, coordinates, setCoordinates} = useDashboardFilters();

    const [values, setValues] = useState<DashboardChartPoint>({
        solar: 0,
        server: 0,
        battery: 0,
        idInstallation: 0,
        idScenario: 0,
    });

    const current: DashboardChartPoint = {
        ...values,
        idInstallation: installations.selected?.id ?? 0,
        idScenario: scenarios.selected?.id ?? 0,
    };

    return (
        <>
            <h1 className="dashboard-page-title">Tableau de bord</h1>

            <DashboardFilters
                installations={installations}
                scenarios={scenarios}
                serverLoad={serverLoad}
                onServerLoadChange={setServerLoad}
                coordinates={coordinates}
                onCoordinatesChange={setCoordinates}
            />

            <DashboardStats current={current}/>

            <div className="mt-4 bg-white/5 rounded-xl p-4">
                <BarChart current={current} onChange={setValues}/>
            </div>
        </>
    );
}