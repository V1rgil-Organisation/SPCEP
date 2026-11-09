import {useState} from "react";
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

    const [expanded, setExpanded] = useState(false);

    const features = isPanel ? featuresPanel(installationId, panels, device as PanelType) : featuresBattery(device as BatteryType);
    const quantity = quantityDevice(installationId, panels, batteries, device, isPanel);

    if (!visibility && quantity === 0) return null;

    const type = isPanel ? "Panneau" : "Batterie";

    const devicePanels = panels.filter(p => p.installationId === installationId && p.typeId === device.id);
    const deviceBatteries = batteries.filter(b => b.installationId === installationId && b.typeId === device.id);

    return (
        <>
            <tr
                onClick={() => setExpanded(!expanded)}
                className={`device-row ${expanded ? "is-expanded" : ""}`}
            >

                <td className="device-row-cell"> {type} </td>
                <td className="device-row-cell"> {device.name} </td>
                <td className="device-row-cell"> {features} </td>
                <td className="device-row-cell"> x{quantity}</td>

                <td className="device-row-cell device-row-actions-cell">
                    <div className="device-row-actions">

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

                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="device-row-action device-row-expand-action"
                        >
                            <span className={`device-row-expand-icon ${expanded ? "is-expanded" : ""}`}>▼</span>
                        </button>
                    </div>
                </td>
            </tr>

            {expanded && (
                <tr className="device-row-details">
                    <td colSpan={5} className="device-row-details-cell">
                        {isPanel ? (
                            <table className="device-row-details-table">

                                <thead>
                                <tr className="device-row-details-header">
                                    <th className="device-row-details-header-cell"> Numéro</th>
                                    <th className="device-row-details-header-cell"> Angle</th>
                                    <th className="device-row-details-header-cell"> Fonctionnel</th>
                                    <th className="device-row-details-header-cell"> Surface</th>
                                    <th className="device-row-details-header-cell"></th>
                                </tr>
                                </thead>

                                <tbody>
                                <tr>
                                    <td className="device-row-details-cell-item"> Nouveau</td>
                                    <td className="device-row-details-cell-item device-row-centered">
                                        <input
                                            type="number"
                                            placeholder="Angle"
                                            className="device-row-input"
                                        />
                                    </td>

                                    <td className="device-row-details-cell-item device-row-centered">
                                        <input
                                            type="checkbox"
                                            className="device-row-checkbox"
                                        />

                                    </td>

                                    <td className="device-row-details-cell-item device-row-centered">
                                        <input
                                            type="number"
                                            placeholder="Surface"
                                            className="device-row-input"
                                        />
                                    </td>
                                    <td className="device-row-details-cell-item device-row-centered">
                                        <button className="device-row-add-action"> +</button>
                                    </td>
                                </tr>

                                {devicePanels.map((panel, index) => (
                                    <tr key={panel.id} className="device-row-details-item">
                                        <td className="device-row-details-cell-item"> {index + 1}</td>
                                        <td className="device-row-details-cell-item"> {panel.angle}°</td>
                                        <td className="device-row-details-cell-item"> {panel.operational} </td>
                                        <td className="device-row-details-cell-item"> {panel.area}m²</td>
                                        <td className="device-row-details-cell-item device-row-centered">
                                            <button className="device-row-edit-action device-row-inline-action">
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
                                            <button className="device-row-delete-action device-row-inline-action">
                                                <svg viewBox="0 0 1024 1024"
                                                     xmlns="http://www.w3.org/2000/svg"
                                                     width="20"
                                                     height="20"
                                                     fill="currentColor">
                                                    <path
                                                        d="M308.224 168.813714v-33.938285c0-56.32 45.641143-101.888 101.888-101.888h203.776c56.32 0 101.888 45.641143 101.888 101.888v33.938285h237.714286a33.938286 33.938286 0 0 1 0 67.949715H70.509714a33.938286 33.938286 0 0 1 0-67.949715h237.714286z m67.949714 0h271.652572v-33.938285a33.938286 33.938286 0 0 0-33.938286-33.938286H410.112a33.938286 33.938286 0 0 0-33.938286 33.938286v33.938285z m407.186286 710.582857V304.786286a34.084571 34.084571 0 1 1 68.242286 0v605.915428a73.142857 73.142857 0 0 1-73.142857 73.142857H245.540571a73.142857 73.142857 0 0 1-73.142857-73.142857V304.64a33.938286 33.938286 0 0 1 67.949715 0v574.756571a36.571429 36.571429 0 0 0 36.571428 36.571429h469.869714a36.571429 36.571429 0 0 0 36.571429-36.571429zM376.173714 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.140571-33.938285 33.938285-33.938285zM512 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876572 0V372.589714c0-18.724571 15.213714-33.938285 33.938286-33.938285z m135.826286 0c18.797714 0 33.938286 15.213714 33.938285 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.213714-33.938286 33.938286-33.938285z"/>
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>

                        ) : (

                            <table className="device-row-details-table">

                                <thead>
                                <tr className="device-row-details-header">
                                    <th className="device-row-details-header-cell"> Numéro</th>
                                    <th className="device-row-details-header-cell"> Fonctionnel</th>
                                    <th className="device-row-details-header-cell"></th>
                                </tr>
                                </thead>

                                <tbody>
                                <tr>
                                    <td className="device-row-details-cell-item"> Nouveau</td>

                                    <td className="device-row-details-cell-item device-row-centered">
                                        <input
                                            type="checkbox"
                                            className="device-row-checkbox"
                                        />
                                    </td>

                                    <td className="device-row-details-cell-item device-row-centered">
                                        <button className="device-row-add-action"> +</button>
                                    </td>
                                </tr>

                                {deviceBatteries.map((battery, index) => (
                                    <tr key={battery.id} className="device-row-details-item">
                                        <td className="device-row-details-cell-item"> {index + 1}</td>
                                        <td className="device-row-details-cell-item"> {battery.operational} </td>
                                        <td className="device-row-details-cell-item device-row-centered">
                                            <button className="device-row-edit-action device-row-inline-action">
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
                                            <button className="device-row-delete-action device-row-inline-action">
                                                <svg viewBox="0 0 1024 1024"
                                                     xmlns="http://www.w3.org/2000/svg"
                                                     width="20"
                                                     height="20"
                                                     fill="currentColor">
                                                    <path
                                                        d="M308.224 168.813714v-33.938285c0-56.32 45.641143-101.888 101.888-101.888h203.776c56.32 0 101.888 45.641143 101.888 101.888v33.938285h237.714286a33.938286 33.938286 0 0 1 0 67.949715H70.509714a33.938286 33.938286 0 0 1 0-67.949715h237.714286z m67.949714 0h271.652572v-33.938285a33.938286 33.938286 0 0 0-33.938286-33.938286H410.112a33.938286 33.938286 0 0 0-33.938286 33.938286v33.938285z m407.186286 710.582857V304.786286a34.084571 34.084571 0 1 1 68.242286 0v605.915428a73.142857 73.142857 0 0 1-73.142857 73.142857H245.540571a73.142857 73.142857 0 0 1-73.142857-73.142857V304.64a33.938286 33.938286 0 0 1 67.949715 0v574.756571a36.571429 36.571429 0 0 0 36.571428 36.571429h469.869714a36.571429 36.571429 0 0 0 36.571429-36.571429zM376.173714 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.140571-33.938285 33.938285-33.938285zM512 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876572 0V372.589714c0-18.724571 15.213714-33.938285 33.938286-33.938285z m135.826286 0c18.797714 0 33.938286 15.213714 33.938285 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.213714-33.938286 33.938286-33.938285z"/>
                                                </svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        )}
                    </td>
                </tr>
            )}
        </>
    );
}


function featuresPanel(installationId: number, panels: Panel[], panelType: PanelType) {
    const power = panelType.power;
    const efficiency = panelType.efficiency;
    let area = 0;
    for (const p of panels.filter(p => p.installationId === installationId && p.typeId === panelType.id)) {
        area += p.area;
    }
    return power + " Wc - " + area + " m² - " + efficiency + "%";
}

function featuresBattery(batteryType: BatteryType) {
    const capacity = batteryType.capacity;
    const maxPower = batteryType.maxPower ?? batteryType.maxPowerInput;
    const maxDischarging = batteryType.maxDischarging ?? '—';
    const efficiency = batteryType.efficiency;
    return capacity + " Wh - " + maxPower + "W - " + maxDischarging + "W - " + efficiency + "%";
}

function quantityDevice(installationId: number, panels: Panel[], batteries: Battery[], device: PanelType | BatteryType, isPanel: boolean) {
    if (isPanel) {
        return panels.filter(p => p.installationId === installationId && p.typeId === device.id).length;
    } else {
        return batteries.filter(b => b.installationId === installationId && b.typeId === device.id).length;
    }
}
