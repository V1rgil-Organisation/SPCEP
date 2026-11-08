import {useCallback} from "react";
import {useAsyncData} from "../../../shared/hooks/useAsyncData.ts";
import {getDeviceTypes, getInstallationDevices} from "../services/device.service";

export function useInstallationDevices(installationId: number) {
    const fetchDevices = useCallback(
        () => getInstallationDevices(installationId),
        [installationId]
    );

    return useAsyncData(
        fetchDevices,
        "Impossible de récupérer les panneaux et batteries de l'installation."
    );
}

export function useDeviceTypes() {
    return useAsyncData(getDeviceTypes, "Impossible de récupérer les types de périphériques.");
}