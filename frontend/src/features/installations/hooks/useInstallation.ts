import {useAsyncData} from "../../../shared/hook/useAsyncData.ts";
import {getInstallations} from "../services/installationService";

export function useInstallations() {
    const {data, loading, error} = useAsyncData(
        getInstallations,
        "Impossible de récupérer les installations."
    );

    return {installations: data ?? [], loading, error};
}