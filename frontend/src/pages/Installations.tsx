import { useState } from "react";
import type { Installation, PanelType, BatteryType } from "../types/DeviceType";


export default function Installations() {
    const installations: Installation[] = [
        {
            id: 1,
            name: "installation1",
            description: "4 panneaux et 1 batterie",
            panels: [
                {
                    id: 1,
                    type: "Panneau",
                    name: "Mono 400 Wc",
                    power: "400 Wc",
                    efficiency: "100%",
                    quantity: "3",
                    devices: [
                        {
                            "number": 1,
                            "angle": "50°",
                            "area": "20 m²",
                            "operational": "false"
                        },
                        {
                            "number": 2,
                            "angle": "10°",
                            "area": "5 m²",
                            "operational": "true"
                        },
                        {
                            "number": 3,
                            "angle": "20°",
                            "area": "5 m²",
                            "operational": "true"
                        }
                    ]
                },
                {
                    id: 2,
                    type: "Panneau",
                    name: "Poly 330 Wc",
                    power: "330 Wc",
                    efficiency: "85%",
                    quantity: "1",
                    devices: [
                        {
                            "number": 1,
                            "angle": "20°",
                            "area": "5 m²",
                            "operational": "true"
                        }
                    ]
                }
            ],
            batteries: [
                {
                    id: 1,
                    type: "Batterie",
                    name: "Plomb 1,2 kWh",
                    capacity: "1200 Wh",
                    maxPower: "1000 W",
                    maxDischarging: "500 W",
                    efficiency: "100%",
                    quantity: "1",
                    devices: [
                        {
                            "number": 1,
                            "operational": "true",
                        }
                    ]
                }
            ]
        },
        {
            id: 2,
            name: "installation2",
            description: "2 panneaux et 2 batteries",
            panels: [
                {
                    id: 1,
                    type: "Panneau",
                    name: "Mono 400 Wc",
                    power: "400 Wc",
                    efficiency: "100%",
                    quantity: "2",
                    devices: [
                        {
                            "number": 1,
                            "angle": "50°",
                            "area": "20 m²",
                            "operational": "true"
                        },
                        {
                            "number": 2,
                            "angle": "10°",
                            "area": "5 m²",
                            "operational": "true"
                        }
                    ]
                },
                {
                    id: 2,
                    type: "Panneau",
                    name: "Poly 330 Wc",
                    power: "330 Wc",
                    efficiency: "85%",
                    quantity: "0",
                    devices: []
                }
            ],
            batteries: [
                {
                    id: 1,
                    type: "Batterie",
                    name: "Plomb 1,2 kWh",
                    capacity: "1200 Wh",
                    maxPower: "1000 W",
                    maxDischarging: "500 W",
                    efficiency: "100%",
                    quantity: "2",
                    devices: [
                        {
                            "number": 1,
                            "operational": "true",
                        },
                        {
                            "number": 2,
                            "operational": "false",
                        }
                    ]
                }
            ]
        },
        {
            id: 3,
            name: "installation3",
            description: "0 panneau et 0 batterie",
            panels: [],
            batteries: []
        }
    ];


    const [selectedInstallation, setSelectedInstallation] = useState(installations[0]);
    const [selectedVisibility, setSelectedVisibility] = useState(true);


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
                        {selectedInstallation.panels.map((panel) => renderDevice(panel, selectedVisibility))}
                        {selectedInstallation.batteries.map((battery) => renderDevice(battery, selectedVisibility))}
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

function featuresPanel(panel: PanelType) {
    const power = panel.power;
    const efficiency = panel.efficiency;
    let area = 0;
    for (const p of panel.devices) {
        area += Number.parseFloat(p.area);
    }
    return power + " - " + area + " m² - " + efficiency;
}

function featuresBattery(battery: BatteryType) {
    const capacity = battery.capacity;
    const maxPower = battery.maxPower;
    const maxDischarging = battery.maxDischarging;
    const efficiency = battery.efficiency;
    return capacity + " - " + maxPower + " - " + maxDischarging + " - " + efficiency;
}

function quantity(device: PanelType | BatteryType) {
    const maxQuantity = device.quantity;
    let quantity = 0;
    for (const d of device.devices) {
        if (d.operational === "true") quantity++;
    }
    return quantity + "/" + maxQuantity;
}
function renderDevice(device: PanelType | BatteryType, visibility: boolean) {
    const features = device.type === "Panneau" ? featuresPanel(device as PanelType) : featuresBattery(device as BatteryType);

    return (
        (visibility || device.quantity !== "0") && (
            <tr key={device.id}
                className="cursor-pointer transition-colors bg-black/20 hover:bg-white/10">
                <td className="border border-white/10 px-6 py-4 text-white/80">{device.type}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{device.name}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{features}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80">{quantity(device)}</td>
                <td className="border border-white/10 px-6 py-4 text-white/80"></td>
            </tr>
        )
    );
}
