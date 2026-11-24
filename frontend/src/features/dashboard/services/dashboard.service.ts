import {API_ENDPOINTS} from '../../../config/env';
import {apiFetch} from '../../../shared/api/apiClient';
import type {DashboardChartPoint, WeatherPreviewResponse} from '../types/dashboard.types';

const WEATHER_PREVIEW_REQUEST = {
    dateStart: '2025-01-01T00:00',
    dateEnd: '2026-11-30T23:00',
    idInstallation: 1,
    nbDot: 10,
};

export async function getDashboardOptions(endpoint: string): Promise<Array<{ id: number; name: string }>> {
    return apiFetch<Array<{ id: number; name: string }>>(endpoint);
}

export async function getWeatherPreview(): Promise<DashboardChartPoint[]> {
    const response = await apiFetch<WeatherPreviewResponse>(API_ENDPOINTS.APIMETEO, {
        method: 'POST',
        body: WEATHER_PREVIEW_REQUEST,
    });

    return response.dates.map((date, index) => {
        const parsedDate = new Date(date);

        return {
            date,
            solar: Number(response.panelPower[index] ?? 0),
            server: Math.max(0, Number(response.tiltedIrradiances[index] ?? 0) / 10),
            battery: Number(response.batteryPower[index] ?? 0),
            label: parsedDate.toLocaleDateString('fr-FR', {day: '2-digit', month: 'short'}),
            day: parsedDate.getDate(),
            month: parsedDate.getMonth(),
        };
    });
}
