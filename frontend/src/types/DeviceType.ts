export type Installation = {
    id: number;
    name: string;
    description: string;
    panels: PanelType[];
    batteries: BatteryType[];
};  

type Panel = {
    number: number;
    angle: string;
    area: string;
    operational: "true" | "false";
};

type Battery = {
    number: number;
    operational: "true" | "false";
};

export type PanelType = {
    id: number;
    type: string;
    name: string;
    power: string;
    efficiency: string;
    quantity: string;
    devices: Panel[];
};

export type BatteryType = {
    id: number;
    type: string;
    name: string;
    capacity: string;
    maxPower: string;
    maxDischarging: string;
    efficiency: string;
    quantity: string;
    devices: Battery[];
};