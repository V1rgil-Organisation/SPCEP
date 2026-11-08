import {ListStatsGrid} from "../../../shared/components/list-stats-grid";
import {useDeviceTypes, useInstallationDevices} from "../hooks/useDevices";
import {batteryCapacity, countOperational, peakPower, totalSurface,} from "../utils/installationStats";
import DevicesList from "./DeviceList";

interface InstallationDetailsProps {
    installationId: number;
}

export default function InstallationDetails({installationId}: InstallationDetailsProps) {
    const devices = useInstallationDevices(installationId);
    const types = useDeviceTypes();

    const errorMessage = devices.error ?? types.error;
    if (errorMessage) {
        return <p role="alert" className="mt-6 text-red-300">{errorMessage}</p>;
    }

    if (!devices.data || !types.data) {
        return <p className="mt-6 text-white/70">Chargement des périphériques…</p>;
    }

    const {panels, batteries} = devices.data;
    const {panelTypes, batteryTypes} = types.data;

    const stats = [
        {title: "Puissance crête", value: peakPower(panels, panelTypes), unit: "Wc"},
        {title: "Capacité batterie", value: batteryCapacity(batteries, batteryTypes), unit: "Wh"},
        {title: "Panneaux actifs", value: countOperational(panels), unit: ''},
        {title: "Batteries actives", value: countOperational(batteries), unit: ''},
        {title: "Surface totale", value: totalSurface(panels), unit: "m²"},
    ];

    return (
        <>
            <div className="overflow-x-auto rounded-lg mt-6">
                <ListStatsGrid stats={stats}/>
            </div>

            <DevicesList
                installationId={installationId}
                panels={panels}
                batteries={batteries}
                panelsTypes={panelTypes}
                batteriesTypes={batteryTypes}
            />
        </>
    );
}