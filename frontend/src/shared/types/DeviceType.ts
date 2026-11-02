// export type Installation = {
//     id: number;
//     name: string;
//     description: string;
// };  

export type Panel = {
    id: number;
    installationId: number;
    typeId: number;
    angle: number;
    area: number;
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
    userId: number | null;
    name: string;
    power: number;
    efficiency: number;
};

export type BatteryType = {
    id: number;
    userId: number | null;
    name: string;
    capacity: number;
    maxPower: number;
    maxDischarging: number;
    efficiency: number;
};