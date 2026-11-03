import { useState } from "react";
import type { Panel, Battery, PanelType, BatteryType } from "../../../shared/types/DeviceType";
import DeviceRow from "./DeviceRow.tsx";

interface DevicesListProps {
    installationId: number;
    panels: Panel[];
    batteries: Battery[];
    panelsTypes: PanelType[];
    batteriesTypes: BatteryType[];
}

export default function DevicesList({
    installationId,
    panels,
    batteries,
    panelsTypes,
    batteriesTypes
}: DevicesListProps) {

    const [selectedVisibility, setSelectedVisibility] = useState(true);

    return (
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
                        {panelsTypes.map(panel => (
                            <DeviceRow
                                key={`panel-${panel.id}`}
                                installationId={installationId}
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
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="inline-block mr-2">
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