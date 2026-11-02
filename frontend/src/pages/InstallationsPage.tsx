import { useState } from "react";
import type { PanelType, BatteryType, Panel, Battery } from "../shared/types/DeviceType";
import InstallationsList from "../features/installations/components/InstallationList.tsx";
import { ListStatsGrid } from '../shared/components/ListStatsGrid.tsx'
import DevicesList from "../features/installations/components/DeviceList.tsx";
import type { Installation } from "../features/installations/types/installation.types.ts";

export default function InstallationsPage() {
    const panelsTypes: PanelType[] = [
        {
            id: 1,
            userId: null,
            name: "Mono 400 Wc",
            power: 400,
            efficiency: 100,
        },
        {
            id: 2,
            userId: 1,
            name: "Poly 330 Wc",
            power: 330,
            efficiency: 85,
        }
    ];

    const batteriesTypes: BatteryType[] = [
        {
            id: 1,
            userId: null,
            name: "Plomb 1,2 kWh",
            capacity: 1200,
            maxPower: 1000,
            maxDischarging: 500,
            efficiency: 100,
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
            angle: 50,
            area: 20,
            operational: "false"
        },
        {
            id: 2,
            installationId: 1,
            typeId: 1,
            angle: 10,
            area: 5,
            operational: "true"
        },
        {
            id: 3,
            installationId: 1,
            typeId: 1,
            angle: 20,
            area: 3,
            operational: "true"
        },
        {
            id: 4,
            installationId: 1,
            typeId: 2,
            angle: 20,
            area: 5,
            operational: "true"
        },
        {
            id: 5,
            installationId: 2,
            typeId: 1,
            angle: 50,
            area: 20,
            operational: "true"
        },
        {
            id: 6,
            installationId: 2,
            typeId: 1,
            angle: 10,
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
                <InstallationsList
                    installations={installations}
                    selectedInstallation={selectedInstallation}
                    onSelectInstallation={setSelectedInstallation}
                />
            </div>

            <div className="overflow-x-auto rounded-lg mt-6">
                <ListStatsGrid stats={stats} />
            </div>

            <div className="overflow-x-auto rounded-lg mt-6">
                <DevicesList installationId={selectedInstallation.id} batteries={batteries} panels={panels} panelsTypes={panelsTypes} batteriesTypes={batteriesTypes} />
            </div>
        </>
    )
}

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

