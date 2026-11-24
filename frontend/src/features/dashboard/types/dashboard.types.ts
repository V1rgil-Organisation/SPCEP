export type DashboardOption = string | {
    id: number;
    name: string;
};

export type DashboardFilter = {
    title: string;
    options: DashboardOption[];
    selected: DashboardOption | null;
};

export type ServerLoad = {
    connectionCost: number;
    idle: number;
    forecastDays: number;
};

export type DashboardChartPoint = {
    date: string;
    solar: number;
    server: number;
    battery: number;
    label?: string;
    day?: number;
    month?: number;
};

export type WeatherPreviewResponse = {
    dates: string[];
    tiltedIrradiances: number[];
    panelPower: number[];
    batteryPower: number[];
};
