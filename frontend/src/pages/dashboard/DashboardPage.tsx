import {
    DashboardChartCard,
    DashboardFilters,
    DashboardStats,
    useDashboardFilters,
    useDashboardWeather,
} from '../../features/dashboard';

export default function DashboardPage() {
    const {filters, selectOption} = useDashboardFilters();
    const {data, current, loading, error, setCurrent} = useDashboardWeather();

    return (
        <>
            <h1 className="dashboard-page-title">Tableau de bord</h1>

            <DashboardFilters filters={filters} onSelect={selectOption}/>

            {error && <p role="alert" className="dashboard-error">{error}</p>}

            <DashboardStats current={current}/>
            <DashboardChartCard data={data} loading={loading} onChange={setCurrent}/>
        </>
    );
}
