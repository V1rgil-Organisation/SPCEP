export type DashboardOption = {
    id: number;
    name: string;
};

export type ServerLoad = {
    connectionCost: number;
    idle: number;
};

export type DashboardChartPoint = {
    solar: number;
    server: number;
    battery: number;
    idInstallation: number;
    idScenario: number;
};