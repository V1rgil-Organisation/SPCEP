import {useState} from 'react';
import {DashboardFilters, DashboardStats, useDashboardFilters} from '@/features/dashboard';
import type {DashboardChartPoint} from '@/features/dashboard';
import BarChart from '@/shared/components/chart/BarChart';

export default function DashboardPage() {
    const {
        installations,
        scenarios,
        serverLoad,
        coordinates,
        preferencesLoaded,
        preferenceError,
        onFilterChangeCloseServerLoad,
        onFilterChangeCloseCoordinates,
    } = useDashboardFilters();

    const [values, setValues] = useState<DashboardChartPoint>({
        solar: 0,
        server: 0,
        battery: 0,
        idInstallation: 0,
        idScenario: 0,
        serverBaseConsumption: 0,
        consumptionPerPerson: 0,
    });

    const current: DashboardChartPoint = {
        ...values,
        idInstallation: installations.selected?.id ?? 0,
        idScenario: scenarios.selected?.id ?? 0,
        serverBaseConsumption: serverLoad.idle,
        consumptionPerPerson: serverLoad.connectionCost,
    };

    const [nbDays, setNbDays] = useState(12);

    return (
        <>
            <h1 className="dashboard-page-title">Tableau de bord</h1>

            <DashboardFilters
                installations={installations}
                scenarios={scenarios}
                serverLoad={serverLoad}
                coordinates={coordinates}
                onFilterChangeCloseServerLoad={onFilterChangeCloseServerLoad}
                onFilterChangeCloseCoordinates={onFilterChangeCloseCoordinates}
                preferencesLoaded={preferencesLoaded}
                preferenceError={preferenceError}
                nbDays={nbDays}
                setNbDays={setNbDays}
            />

            <DashboardStats current={current}/>

            <div className="mt-4 bg-white/5 rounded-xl p-4">
                {installations.selected && scenarios.selected && (<BarChart current={current} onChange={setValues} nbDays={nbDays}/>)}
            </div>
        </>
    );
}