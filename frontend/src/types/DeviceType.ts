export type Installation = {
    id: number;
    name: string;
    description: string;
};  

export type Panel = {
    id: number;
    installationId: number;
    typeId: number;
    angle: string;
    area: string;
    operational: "true" | "false";
};

export type Battery = {
    id: number;
    installationId: number;
    typeId: number;
    operational: "true" | "false";
};

export type PanelType = {
    id: number;
    type: string;
    name: string;
    power: string;
    efficiency: string;
};

export type BatteryType = {
    id: number;
    type: string;
    name: string;
    capacity: number;
    maxPower: string;
    maxDischarging: string;
    efficiency: string;
};