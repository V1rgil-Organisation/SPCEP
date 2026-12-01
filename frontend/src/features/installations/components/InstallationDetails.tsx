import {ListStatsGrid} from "../../../shared/components/list-stats-grid";
import {useDeviceTypes, useInstallationDevices} from "../hooks/useDevices";
import {batteryCapacity, peakPower, totalSurface,} from "../utils/installationStats";
import DevicesList from "./DeviceList";
import "./InstallationDetails.css";

interface InstallationDetailsProps {
    installationId: number;
    editable: boolean;
}

export default function InstallationDetails({installationId, editable}: InstallationDetailsProps) {
    const devices = useInstallationDevices(installationId);
    const types = useDeviceTypes();

    const errorMessage = devices.error ?? types.error;
    if (errorMessage) {
        return <p role="alert"
                  className="installation-details-message installation-details-message--error">{errorMessage}</p>;
    }

    if (!devices.data || !types.data) {
        return <p className="installation-details-message">Chargement des périphériques…</p>;
    }

    const {panels, batteries} = devices.data;
    const {panelTypes, batteryTypes} = types.data;

    const stats = [
        {title: "Puissance crête", value: peakPower(panels, panelTypes).toFixed(2), unit: "Wc"},
        {title: "Capacité batterie", value: batteryCapacity(batteries, batteryTypes).toFixed(2), unit: "Wh"},
        {title: "Panneaux installés", value: panels.length, unit: ''},
        {title: "Batteries installées", value: batteries.length, unit: ''},
        {title: "Surface totale", value: totalSurface(panels, panelTypes).toFixed(2), unit: "m²"},
    ];

    return (
        <>
            <div className="installation-details-stats">
                <ListStatsGrid stats={stats}/>
            </div>

            <DevicesList
                installationId={installationId}
                editable={editable}
                onDevicesChanged={devices.refresh}
                panels={panels}
                batteries={batteries}
                panelsTypes={panelTypes}
                batteriesTypes={batteryTypes}
            />
        </>
    );
}