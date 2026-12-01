import {useCallback, useState} from "react";
import {useAsyncData} from "../../../shared/hooks/useAsyncData.ts";
import {getDeviceTypes, getInstallationDevices} from "../services/device.service";

export function useInstallationDevices(installationId: number) {
    const [refreshKey, setRefreshKey] = useState(0);
    const fetchDevices = useCallback(() => getInstallationDevices(installationId), [installationId]);
    const state = useAsyncData(
        fetchDevices,
        "Impossible de récupérer les panneaux et batteries de l'installation.",
        refreshKey
    );
    const refresh = useCallback(() => setRefreshKey((key) => key + 1), []);

    return {...state, refresh};
}

export function useDeviceTypes() {
    return useAsyncData(getDeviceTypes, "Impossible de récupérer les types de périphériques.");
}