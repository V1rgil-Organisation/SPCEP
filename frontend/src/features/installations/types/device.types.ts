export interface PanelType {
    id: number;
    userId: number | null;
    name: string;
    power: number;
    temperatureCoefficient: number;
    area: number;
}

export interface BatteryType {
    id: number;
    userId: number | null;
    name: string;
    capacity: number;
    maxPowerInput: number;
    efficiency: number;
}

export interface Panel {
    id: number;
    installationId: number;
    typeId: number;
}

export interface Battery {
    id: number;
    installationId: number;
    typeId: number;
}
