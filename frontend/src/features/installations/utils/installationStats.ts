import type {Battery, BatteryType, Panel, PanelType} from "../../../shared/types/DeviceType";

function sum(values: number[]): number {
    return values.reduce((total, value) => total + value, 0);
}

export function peakPower(panels: Panel[], panelTypes: PanelType[]): number {
    return sum(
        panels.map((panel) => panelTypes.find((type) => type.id === panel.typeId)?.power ?? 0)
    );
}

export function batteryCapacity(batteries: Battery[], batteryTypes: BatteryType[]): number {
    return sum(
        batteries.map(
            (battery) => batteryTypes.find((type) => type.id === battery.typeId)?.capacity ?? 0
        )
    );
}

export function countOperational(devices: { operational: boolean }[]): number {
    return devices.filter((device) => device.operational).length;
}

export function totalSurface(panels: Panel[]): number {
    return sum(panels.map((panel) => panel.area));
}