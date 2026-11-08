import {useAsyncData} from "../../../shared/hooks/useAsyncData.ts";
import {getInstallations} from "../services/installation.service";

export function useInstallations() {
    const {data, loading, error} = useAsyncData(
        getInstallations,
        "Impossible de récupérer les installations."
    );

    return {installations: data ?? [], loading, error};
}