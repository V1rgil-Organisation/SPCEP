import {BarChart} from '../../../shared/components/bar-chart';
import type {DashboardChartPoint} from '../types/dashboard.types';

type DashboardChartCardProps = {
    data: DashboardChartPoint[];
    loading: boolean;
    onChange: (point: DashboardChartPoint) => void;
};

export default function DashboardChartCard({data, loading, onChange}: DashboardChartCardProps) {
    return (
        <div className="dashboard-chart-card">
            {loading ? (
                <p className="dashboard-chart-loading">Chargement du graphique…</p>
            ) : (
                <BarChart data={data} onChange={onChange}/>
            )}
        </div>
    );
}
