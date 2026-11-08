export interface PanelType {
    id: number;
    userId: number | null;
    name: string;
    power: number;
    efficiency?: number;
    temperatureCoefficient: number;
}

export interface BatteryType {
    id: number;
    userId: number | null;
    name: string;
    capacity: number;
    maxPowerInput: string;
    maxPower?: number;
    maxDischarging?: number;
    efficiency: number;
}

export interface Panel {
    id: number;
    installationId: number;
    typeId: number;
    angle: number;
    area: number;
    operational: boolean;
}

export interface Battery {
    id: number;
    installationId: number;
    typeId: number;
    operational: boolean;
}
