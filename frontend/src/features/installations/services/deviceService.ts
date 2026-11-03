import {apiFetch} from "../../../api/apiClient";
import {API_ENDPOINTS} from "../../../config/api";
import type {Battery, BatteryType, Panel, PanelType} from "../../../shared/types/DeviceType";

export interface InstallationDevices {
    panels: Panel[];
    batteries: Battery[];
}

export interface DeviceTypes {
    panelTypes: PanelType[];
    batteryTypes: BatteryType[];
}

export async function getInstallationDevices(installationId: number): Promise<InstallationDevices> {
    const [panels, batteries] = await Promise.all([
        apiFetch<Panel[]>(API_ENDPOINTS.installationPanels(installationId)),
        apiFetch<Battery[]>(API_ENDPOINTS.installationBatteries(installationId)),
    ]);

    return {panels, batteries};
}

export async function getDeviceTypes(): Promise<DeviceTypes> {
    const [panelTypes, batteryTypes] = await Promise.all([
        apiFetch<PanelType[]>(API_ENDPOINTS.PANEL_TYPES),
        apiFetch<BatteryType[]>(API_ENDPOINTS.BATTERY_TYPES),
    ]);

    return {panelTypes, batteryTypes};
}