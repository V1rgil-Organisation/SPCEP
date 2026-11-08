import { useState } from "react";
import type { Battery, BatteryType, Panel, PanelType } from "../types/device.types";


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
                className={`cursor-pointer transition-all duration-200 border-l-4 ${expanded
                    ? "bg-white/15 border-l-blue-200"
                    : "bg-white/5 border-l-transparent hover:bg-white/10"
                    }`}
            >

                <td className="border border-white/10 px-6 py-4 text-white/80"> {type} </td>
                <td className="border border-white/10 px-6 py-4 text-white/80"> {device.name} </td>
                <td className="border border-white/10 px-6 py-4 text-white/80"> {features} </td>
                <td className="border border-white/10 px-6 py-4 text-white/80"> x{quantity}</td>

                <td className="border border-white/10 px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-6">

                        <button className="text-white hover:text-blue-400 transition-colors text-xl" title="Modifier">
                            <svg
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                fill="#FFFFFF">
                                <path d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z" />
                            </svg>
                        </button>

                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-white hover:text-blue-400 font-bold transition-colors text-xl"
                        >
                            <span className={`inline-block transition-transform ${expanded ? "rotate-180" : ""}`}>▼</span>
                        </button>
                    </div>
                </td>
            </tr>

            {expanded && (
                <tr className="bg-white/5">
                    <td colSpan={5} className="border border-white/10 p-4 md:p-6">
                        {isPanel ? (
                            <table className="w-full border-collapse text-white/80">

                                <thead>
                                    <tr className="bg-white/10 text-white/70 uppercase text-sm">
                                        <th className="border border-white/10 p-3 text-left"> Numéro </th>
                                        <th className="border border-white/10 p-3"> Angle </th>
                                        <th className="border border-white/10 p-3"> Fonctionnel </th>
                                        <th className="border border-white/10 p-3"> Surface </th>
                                        <th className="border border-white/10 p-3"></th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td className="border border-white/10 px-6 py-3 text-left"> Nouveau </td>
                                        <td className="border border-white/10 px-6 py-3 text-center">
                                            <input
                                                type="number"
                                                placeholder="Angle"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                                            />
                                        </td>

                                        <td className="border border-white/10 px-6 py-3 text-center">
                                            <input
                                                type="checkbox"
                                                className="accent-blue-500 w-5 h-5 cursor-pointer"
                                            />

                                        </td>

                                        <td className="border border-white/10 px-6 py-3 text-center">
                                            <input
                                                type="number"
                                                placeholder="Surface"
                                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-white/40 focus:outline-none focus:border-white/30 transition-colors"
                                            />
                                        </td>
                                        <td className="border border-white/10 p-2 text-center">
                                            <button className="text-green-400 text-xl"> + </button>
                                        </td>
                                    </tr>

                                    {devicePanels.map((panel, index) => (
                                        <tr key={panel.id} className="hover:bg-white/10 transition-colors">
                                            <td className="border border-white/10 px-6 py-3 text-left"> {index + 1}</td>
                                            <td className="border border-white/10 px-6 py-3 text-left"> {panel.angle}° </td>
                                            <td className="border border-white/10 px-6 py-3 text-left"> {panel.operational} </td>
                                            <td className="border border-white/10 px-6 py-3 text-left"> {panel.area}m² </td>
                                            <td className="border border-white/10 px-6 py-3 text-center">
                                                <button className="text-red-400 mr-3">
                                                    <svg
                                                        viewBox="0 0 20 20"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="#FFFFFF">
                                                        <path d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z" />
                                                    </svg>
                                                </button>
                                                <button className="text-red-400">
                                                    <svg viewBox="0 0 1024 1024"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="#FFFFFF">
                                                        <path d="M308.224 168.813714v-33.938285c0-56.32 45.641143-101.888 101.888-101.888h203.776c56.32 0 101.888 45.641143 101.888 101.888v33.938285h237.714286a33.938286 33.938286 0 0 1 0 67.949715H70.509714a33.938286 33.938286 0 0 1 0-67.949715h237.714286z m67.949714 0h271.652572v-33.938285a33.938286 33.938286 0 0 0-33.938286-33.938286H410.112a33.938286 33.938286 0 0 0-33.938286 33.938286v33.938285z m407.186286 710.582857V304.786286a34.084571 34.084571 0 1 1 68.242286 0v605.915428a73.142857 73.142857 0 0 1-73.142857 73.142857H245.540571a73.142857 73.142857 0 0 1-73.142857-73.142857V304.64a33.938286 33.938286 0 0 1 67.949715 0v574.756571a36.571429 36.571429 0 0 0 36.571428 36.571429h469.869714a36.571429 36.571429 0 0 0 36.571429-36.571429zM376.173714 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.140571-33.938285 33.938285-33.938285zM512 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876572 0V372.589714c0-18.724571 15.213714-33.938285 33.938286-33.938285z m135.826286 0c18.797714 0 33.938286 15.213714 33.938285 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.213714-33.938286 33.938286-33.938285z" />
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                        ) : (

                            <table className="w-full border-collapse text-white/80">

                                <thead>
                                    <tr className="bg-white/10 text-white/70 uppercase text-sm">
                                        <th className="border border-white/10 p-3 text-left"> Numéro </th>
                                        <th className="border border-white/10 p-3"> Fonctionnel </th>
                                        <th className="border border-white/10 p-3"></th>
                                    </tr>
                                </thead>

                                <tbody>
                                    <tr>
                                        <td className="border border-white/10 px-6 py-3 text-left"> Nouveau </td>

                                        <td className="border border-white/10 px-6 py-3 text-center">
                                            <input
                                                type="checkbox"
                                                className="accent-blue-500 w-5 h-5 cursor-pointer"
                                            />
                                        </td>

                                        <td className="border border-white/10 p-2 text-center">
                                            <button className="text-green-400 text-xl"> + </button>
                                        </td>
                                    </tr>

                                    {deviceBatteries.map((battery, index) => (
                                        <tr key={battery.id} className="hover:bg-white/10 transition-colors">
                                            <td className="border border-white/10 px-6 py-3 text-left"> {index + 1}</td>
                                            <td className="border border-white/10 px-6 py-3 text-left"> {battery.operational} </td>
                                            <td className="border border-white/10 px-6 py-3 text-center">
                                                <button className="text-blue-400 mr-3">
                                                    <svg
                                                        viewBox="0 0 20 20"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="#FFFFFF">
                                                        <path d="M14.846 1.403l3.752 3.753.625-.626A2.653 2.653 0 0015.471.778l-.625.625zm2.029 5.472l-3.752-3.753L1.218 15.028 0 19.998l4.97-1.217L16.875 6.875z" />
                                                    </svg>
                                                </button>
                                                <button className="text-red-400">
                                                    <svg viewBox="0 0 1024 1024"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="20"
                                                        height="20"
                                                        fill="#FFFFFF">
                                                        <path d="M308.224 168.813714v-33.938285c0-56.32 45.641143-101.888 101.888-101.888h203.776c56.32 0 101.888 45.641143 101.888 101.888v33.938285h237.714286a33.938286 33.938286 0 0 1 0 67.949715H70.509714a33.938286 33.938286 0 0 1 0-67.949715h237.714286z m67.949714 0h271.652572v-33.938285a33.938286 33.938286 0 0 0-33.938286-33.938286H410.112a33.938286 33.938286 0 0 0-33.938286 33.938286v33.938285z m407.186286 710.582857V304.786286a34.084571 34.084571 0 1 1 68.242286 0v605.915428a73.142857 73.142857 0 0 1-73.142857 73.142857H245.540571a73.142857 73.142857 0 0 1-73.142857-73.142857V304.64a33.938286 33.938286 0 0 1 67.949715 0v574.756571a36.571429 36.571429 0 0 0 36.571428 36.571429h469.869714a36.571429 36.571429 0 0 0 36.571429-36.571429zM376.173714 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.140571-33.938285 33.938285-33.938285zM512 338.651429c18.724571 0 33.938286 15.213714 33.938286 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876572 0V372.589714c0-18.724571 15.213714-33.938285 33.938286-33.938285z m135.826286 0c18.797714 0 33.938286 15.213714 33.938285 33.938285v407.478857a33.938286 33.938286 0 0 1-67.876571 0V372.589714c0-18.724571 15.213714-33.938286 33.938286-33.938285z" />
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
