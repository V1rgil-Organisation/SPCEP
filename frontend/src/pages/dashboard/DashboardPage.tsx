import { useState, useEffect } from "react";
import {
    DashboardFilters,
    DashboardStats,
    useDashboardFilters,
} from '../../features/dashboard';
import BarChart from "../../shared/components/chart/BarChart";
import type {DashboardChartPoint} from '../../types/dashboard.types';

export default function DashboardPage() {
    const {filters, selectOption, serverLoad, updateServerLoad} = useDashboardFilters();

    const [current, setCurrent] = useState<DashboardChartPoint>({
        solar: 0,
        server: 0,
        battery: 0,
        idInstallation: 0,
        idScenario: 0,
    });

    // Récupérer la première Installation disponible
    useEffect(() => {
        const installationFilter = filters.find(filter => filter.title === "Installation");
        const firstInstallation = installationFilter?.options.find(option => typeof option !== "string");
        if (firstInstallation) setCurrent(current => ({...current, idInstallation: firstInstallation.id}));
    }, [filters]);

    return (
        <>
            <h1 className="dashboard-page-title">Tableau de bord</h1>

            <DashboardFilters
                filters={filters}
                onSelect={selectOption}
                onChangeIdInstallation={(idInstallation) => setCurrent(current => ({...current, idInstallation}))}
                onChangeIdScenario={(idScenario) => setCurrent(current => ({...current, idScenario}))}
                serverLoad={serverLoad} updateServerLoad={updateServerLoad}
            />

            <DashboardStats current={current}/>

            <div className="mt-4 bg-white/5 rounded-xl p-4">
                <BarChart current={current} onChange={setCurrent}/>
            </div>
        </>
    );
}
