import {
    DashboardChartCard,
    DashboardFilters,
    DashboardStats,
    useDashboardFilters,
    useDashboardWeather,
} from '../../features/dashboard';

export default function DashboardPage() {
    const {filters, selectOption, serverLoad, updateServerLoad} = useDashboardFilters();
    const {data, current, loading, error, setCurrent} = useDashboardWeather();

    return (
        <>
            <h1 className="dashboard-page-title">Tableau de bord</h1>

            <DashboardFilters filters={filters} onSelect={selectOption} serverLoad={serverLoad} updateServerLoad={updateServerLoad}/>

            {error && <p role="alert" className="dashboard-error">{error}</p>}

            <DashboardStats current={current}/>
            <DashboardChartCard data={data} loading={loading} onChange={setCurrent}/>
        </>
    );
}
