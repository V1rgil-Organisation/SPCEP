import {apiFetch} from "../../../shared/api/apiClient";
import {API_ENDPOINTS} from "../../../config/env";
import type {Battery, BatteryType, Panel, PanelType} from "../types/device.types";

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

export async function setDeviceQuantity(
    installationId: number,
    typeId: number,
    quantity: number,
    isPanel: boolean
): Promise<void> {
    const devices = await getInstallationDevices(installationId);
    const existing = (isPanel ? devices.panels : devices.batteries)
        .filter((device) => device.typeId === typeId);

    if (quantity < existing.length) {
        const toDelete = existing.slice(quantity);
        const baseUrl = isPanel
            ? API_ENDPOINTS.installationPanels(installationId)
            : API_ENDPOINTS.installationBatteries(installationId);

        await Promise.all(toDelete.map((device) =>
            apiFetch<void>(`${baseUrl}/${device.id}`, {method: "DELETE"})
        ));
        return;
    }

    const toCreate = quantity - existing.length;
    const url = isPanel
        ? API_ENDPOINTS.installationPanels(installationId)
        : API_ENDPOINTS.installationBatteries(installationId);
    await Promise.all(Array.from({length: toCreate}, () =>
        apiFetch<void>(url, {
            method: "POST",
            body: {typeId},
        })
    ));
}