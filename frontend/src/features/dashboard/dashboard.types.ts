export type DashboardOption = {
    id: number;
    name: string;
};

export type ServerLoad = {
    connectionCost: number;
    idle: number;
};

export type Coordinates = {
    longitude: number;
    latitude: number;
};

export type DashboardParameters = Coordinates & ServerLoad;

export type DashboardChartPoint = {
    solar: number;
    server: number;
    serverWanted: number;
    battery: number;
    idInstallation: number;
    idScenario: number;
    serverBaseConsumption: number;
    consumptionPerPerson: number;
};