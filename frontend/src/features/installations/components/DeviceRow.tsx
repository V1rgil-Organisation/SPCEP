import type {Battery, BatteryType, Panel, PanelType} from "../types/device.types";
import "./DeviceRow.css";

type DeviceRowProps = {
    installationId: number;
    panels: Panel[];
    batteries: Battery[];
    device: PanelType | BatteryType;
    isPanel: boolean;
    visibility: boolean;
};

export default function DeviceRow({
                                      installationId,
                                      panels,
                                      batteries,
                                      device,
                                      isPanel,
                                      visibility
                                  }: DeviceRowProps) {
    const features = "power" in device ? featuresPanel(device) : featuresBattery(device);
    const quantity = quantityDevice(installationId, panels, batteries, device, isPanel);

    if (!visibility && quantity === 0) return null;

    const type = isPanel ? "Panneau" : "Batterie";

    return (
        <tr className="device-row">
            <td className="device-row-cell">{type}</td>
            <td className="device-row-cell">{device.name}</td>
            <td className="device-row-cell">{features}</td>
            <td className="device-row-cell">x{quantity}</td>
            <td className="device-row-cell device-row-actions-cell">
                <button className="device-row-action device-row-edit-action" title="Modifier">
                    <svg
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        fill="currentColor">
                        <path
                            d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z"/>
                    </svg>
                </button>
            </td>
        </tr>
    );
}

function featuresPanel(panelType: PanelType) {
    return `${panelType.power} Wc - ${panelType.temperatureCoefficient} %/°C - ${panelType.area} m²`;
}

function featuresBattery(batteryType: BatteryType) {
    return `${batteryType.capacity} Wh - ${batteryType.maxPowerInput} W - ${batteryType.efficiency}%`;
}

function quantityDevice(
    installationId: number,
    panels: Panel[],
    batteries: Battery[],
    device: PanelType | BatteryType,
    isPanel: boolean
) {
    if (isPanel) {
        return panels.filter((panel) => panel.installationId === installationId && panel.typeId === device.id).length;
    }

    return batteries.filter((battery) => battery.installationId === installationId && battery.typeId === device.id).length;
}
