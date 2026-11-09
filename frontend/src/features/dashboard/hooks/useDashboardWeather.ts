import {useEffect, useState} from 'react';
import {getWeatherPreview} from '../services/dashboard.service';
import type {DashboardChartPoint} from '../types/dashboard.types';

const DEFAULT_CHART_POINT: DashboardChartPoint = {
    date: '',
    solar: 0,
    server: 0,
    battery: 0,
    label: '',
    day: 0,
    month: 0,
};

export function useDashboardWeather() {
    const [data, setData] = useState<DashboardChartPoint[]>([]);
    const [current, setCurrent] = useState(DEFAULT_CHART_POINT);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let cancelled = false;

        async function loadWeatherPreview() {
            setLoading(true);
            setError(null);

            try {
                const points = await getWeatherPreview();

                if (cancelled) return;

                setData(points);
                setCurrent(points[0] ?? DEFAULT_CHART_POINT);
            } catch (loadError) {
                if (cancelled) return;

                console.error(loadError);
                setError('Impossible de charger les prévisions météo.');
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        void loadWeatherPreview();

        return () => {
            cancelled = true;
        };
    }, []);

    return {data, current, loading, error, setCurrent};
}
