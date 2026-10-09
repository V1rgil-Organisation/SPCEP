import { useState } from "react";
import type { Installation, PanelType, BatteryType, Panel, Battery } from "../shared/types/DeviceType";
import { ListStatsGrid } from '../shared/components/ListStatsGrid.tsx'


export default function InstallationsPage() {
    const panelsTypes: PanelType[] = [
        {
            id: 1,
            type: "Panneau",
            name: "Mono 400 Wc",
            power: 400,
            efficiency: "100%",
        },
        {
            id: 2,
            type: "Panneau",
            name: "Poly 330 Wc",
            power: 330,
            efficiency: "85%",
        }
    ];

    const batteriesTypes: BatteryType[] = [
        {
            id: 1,
            type: "Batterie",
            name: "Plomb 1,2 kWh",
            capacity: 1200,
            maxPower: "1000 W",
            maxDischarging: "500 W",
            efficiency: "100%",
        }
    ];


    const installations: Installation[] = [
        {
            id: 1,
            name: "installation1",
            description: "4 panneaux et 1 batterie"
        },
        {
            id: 2,
            name: "installation2",
            description: "2 panneaux et 2 batteries",
        },
        {
            id: 3,
            name: "installation3",
            description: "0 panneau et 0 batterie",
        }
    ];

    const panels: Panel[] = [
        {
            id: 1,
            installationId: 1,
            typeId: 1,
            angle: "50°",
            area: 20,
            operational: "false"
        },
        {
            id: 2,
            installationId: 1,
            typeId: 1,
            angle: "10°",
            area: 5,
            operational: "true"
        },
        {
            id: 3,
            installationId: 1,
            typeId: 1,
            angle: "20°",
            area: 3,
            operational: "true"
        },
        {
            id: 4,
            installationId: 1,
            typeId: 2,
            angle: "20°",
            area: 5,
            operational: "true"
        },
        {
            id: 5,
            installationId: 2,
            typeId: 1,
            angle: "50°",
            area: 20,
            operational: "true"
        },
        {
            id: 6,
            installationId: 2,
            typeId: 1,
            angle: "10°",
            area: 5,
            operational: "true"
        }
    ]

    const batteries: Battery[] = [
        {
            id: 1,
            installationId: 1,
            typeId: 1,
            operational: "true",
        },
        {
            id: 2,
            installationId: 2,
            typeId: 1,
            operational: "true",
        },
        {
            id: 3,
            installationId: 2,
            typeId: 1,
            operational: "false",
        }
    ]


    const [selectedInstallation, setSelectedInstallation] = useState(installations[0]);
    const [selectedVisibility, setSelectedVisibility] = useState(true);

    const stats = [
        { title: "Puissance crête", value: peakPower(panels, panelsTypes, selectedInstallation.id), unit: "Wc" },
        { title: "Capacité batterie", value: batteryCapacity(batteries, batteriesTypes, selectedInstallation.id), unit: "Wh" },
        { title: "Panneaux actifs", value: activePanels(panels, selectedInstallation.id) },
        { title: "Batteries actives", value: activeBatteries(batteries, selectedInstallation.id) },
        { title: "Surface totale", value: totalSurface(panels, selectedInstallation.id), unit: "m²" },
    ];

    return (
        <>
            <h1>Périphériques</h1>

            <div className="overflow-x-auto rounded-lg mt-6">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-white/10">
                            <th className="w-1/3 border-b border-white/10 px-6 py-4 uppercase text-white/70">Installation</th>
                            <th className="border-b border-white/10 px-6 py-4 uppercase text-white/70">Description</th>
                        </tr>
                    </thead>
                    <tbody>

                        {installations.map((installation) => {
                            const isSelected = installation.id === selectedInstallation.id;

                            return (
                                <tr key={installation.id}
                                    onClick={() => setSelectedInstallation(installation)}
                                    className={`cursor-pointer transition-colors ${isSelected ? "bg-white/20" : "bg-black/20 hover:bg-white/10"}`}>
                                    <td className="border border-white/10 px-6 py-4 text-white/80">{installation.name}</td>
                                    <td className="border border-white/10 px-6 py-4 text-white/80">{installation.description}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>

            <div className="overflow-x-auto rounded-lg mt-6">
                <ListStatsGrid stats={stats} />
            </div>

            <div className="overflow-x-auto rounded-lg mt-6">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="bg-white/10">
                            <th className="w-1/8 border-b border-white/10 px-6 py-4 uppercase text-white/70">Type</th>
                            <th className="w-2/8 border-b border-white/10 px-6 py-4 uppercase text-white/70">Nom</th>
                            <th className="w-3/8 border-b border-white/10 px-6 py-4 uppercase text-white/70">Caractéristiques</th>
                            <th className="w-1/8 border-b border-white/10 px-6 py-4 uppercase text-white/70">Quantités</th>
                            <th onClick={() => setSelectedVisibility(!selectedVisibility)}
                                className="w-1/8 border-b border-white/10 px-6 py-4 uppercase text-white/70">{selectedVisibility ? SvgEye(false) : SvgEye(true)}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {panelsTypes.map((panel) => renderDevice(selectedInstallation.id, panels, batteries, panel, selectedVisibility))}
                        {batteriesTypes.map((battery) => renderDevice(selectedInstallation.id, panels, batteries, battery, selectedVisibility))}
                    </tbody>
                </table>
            </div>
        </>
    )
}

function SvgEye(open: boolean) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" className="inline-block mr-2">
            {open ?
                <>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                </> :
                <>
                    <path d="M3 3l18 18" />
                    <path d="M10.6 5.1A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17.4 17.4 0 0 1-3.2 3.9" />
                    <path d="M6.2 6.2C3.7 8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8" />
                    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
                </>}
        </svg>
    );
};

function peakPower(panels: Panel[], panelsTypes: PanelType[], installationId: number) {
    let power = 0;
    for (const p of panels.filter(p => p.installationId === installationId)) {
        power += (panelsTypes.find(pt => pt.id === p.typeId)?.power || 0);
    }
    return power;
}

function batteryCapacity(batteries: Battery[], batteryTypes: BatteryType[], installationId: number) {
    let capacity = 0;
    for (const b of batteries.filter(b => b.installationId === installationId)) {
        capacity += (batteryTypes.find(bt => bt.id === b.typeId)?.capacity || 0);
    }
    return capacity;
}

function activePanels(panels: Panel[], installationId: number) {
    let active = 0;
    for (const p of panels.filter(p => p.installationId === installationId)) {
        active += (p.operational === "true" ? 1 : 0);
    }
    return active;
}

function activeBatteries(batteries: Battery[], installationId: number) {
    let active = 0;
    for (const b of batteries.filter(b => b.installationId === installationId)) {
        active += (b.operational === "true" ? 1 : 0);
    }
    return active;
}

function totalSurface(panels: Panel[], installationId: number) {
    let surface = 0;
    for (const p of panels.filter(p => p.installationId === installationId)) {
        surface += p.area;
    }
    return surface;
}

function featuresPanel(installationId: number, panels: Panel[], panelType: PanelType) {
    const power = panelType.power;
    const efficiency = panelType.efficiency;
    let area = 0;
    for (const p of panels.filter(p => p.installationId === installationId && p.typeId === panelType.id)) {
        area += p.area;
    }
    return power + " Wc - " + area + " m² - " + efficiency;
}

function featuresBattery(batteryType: BatteryType) {
    const capacity = batteryType.capacity;
    const maxPower = batteryType.maxPower;
    const maxDischarging = batteryType.maxDischarging;
    const efficiency = batteryType.efficiency;
    return capacity + " Wh - " + maxPower + " - " + maxDischarging + " - " + efficiency;
}

function quantityDevice(installationId: number, panels: Panel[], batteries: Battery[], device: PanelType | BatteryType) {
    if (device.type === "Panneau") {
        return panels.filter(p => p.installationId === installationId && p.typeId === device.id).length;
    } else {
        return batteries.filter(b => b.installationId === installationId && b.typeId === device.id).length;
    }
}

function renderDevice(installationId: number, panels: Panel[], batteries: Battery[], device: PanelType | BatteryType, visibility: boolean) {
    const features = device.type === "Panneau" ? featuresPanel(installationId, panels, device as PanelType) : featuresBattery(device as BatteryType);
    const quantity = quantityDevice(installationId, panels, batteries, device);

    return (
        (visibility || quantity !== 0) && (
            <tr key={device.id}
                className="cursor-pointer transition-colors bg-black/20 hover:bg-white/10">
                <td className="border border-white/10 px-6 py-4 text-white/80">{device.type}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{device.name}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{features}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{quantity}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80"></td>
            </tr>
        )
    );
}
