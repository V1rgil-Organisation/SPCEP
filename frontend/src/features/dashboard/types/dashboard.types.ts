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
    solar: number;
    server: number;
    battery: number;
    idInstallation: number;
    idScenario: number;
};
