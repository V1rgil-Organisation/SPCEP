import {useState} from "react";
import type {Battery, BatteryType, Panel, PanelType} from "../types/device.types";
import DeviceRow from "./DeviceRow.tsx";
import "./DeviceList.css";

interface DevicesListProps {
    installationId: number;
    editable: boolean;
    onDevicesChanged: () => void;
    panels: Panel[];
    batteries: Battery[];
    panelsTypes: PanelType[];
    batteriesTypes: BatteryType[];
}

export default function DevicesList({
                                        installationId,
                                        editable,
                                        onDevicesChanged,
                                        panels,
                                        batteries,
                                        panelsTypes,
                                        batteriesTypes
                                    }: DevicesListProps) {

    const [selectedVisibility, setSelectedVisibility] = useState(false);

    return (
        <div className="device-list">
            <table className="device-list-table">
                <thead>
                <tr className="device-list-header">
                    <th className="device-list-header-cell device-list-type-column">Type</th>
                    <th className="device-list-header-cell device-list-name-column">Nom</th>
                    <th className="device-list-header-cell device-list-features-column">Caractéristiques</th>
                    <th className="device-list-header-cell device-list-quantity-column">Quantités</th>
                    <th onClick={() => setSelectedVisibility(!selectedVisibility)}
                        className="device-list-header-cell device-list-visibility-column"
                        title={selectedVisibility ? "Masquer les périphériques absents" : "Afficher tous les périphériques"}
                        aria-label={selectedVisibility ? "Masquer les périphériques absents" : "Afficher tous les périphériques"}
                    >{selectedVisibility ? SvgEye(true) : SvgEye(false)}</th>
                </tr>
                </thead>
                <tbody>
                {panelsTypes.map(panel => (
                    <DeviceRow
                        key={`panel-${panel.id}`}
                        installationId={installationId}
                        editable={editable}
                        onDevicesChanged={onDevicesChanged}
                        panels={panels}
                        batteries={batteries}
                        device={panel}
                        isPanel={true}
                        visibility={selectedVisibility}
                    />
                ))}

                {batteriesTypes.map(battery => (
                    <DeviceRow
                        key={`battery-${battery.id}`}
                        installationId={installationId}
                        editable={editable}
                        onDevicesChanged={onDevicesChanged}
                        panels={panels}
                        batteries={batteries}
                        device={battery}
                        isPanel={false}
                        visibility={selectedVisibility}
                    />
                ))}

                </tbody>
            </table>
        </div>
    );
}

function SvgEye(open: boolean) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="device-list-eye"
        >
            {open ? (
                <>
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/>
                    <circle cx="12" cy="12" r="3"/>
                </>
            ) : (
                <>
                    <path d="M3 3l18 18"/>
                    <path d="M10.6 5.1A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17.4 17.4 0 0 1-3.2 3.9"/>
                    <path d="M6.2 6.2C3.7 8 2 12 2 12s3.5 7 10 7c1.4 0 2.7-.3 3.8-.8"/>
                    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>
                </>
            )}
        </svg>
    );
}