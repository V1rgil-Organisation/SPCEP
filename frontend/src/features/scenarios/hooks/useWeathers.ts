import { useAsyncData } from "../../../shared/hooks/useAsyncData.ts";
import { getWeathers } from "../services/weather.service";

export function useWeathers() {
    const { data, loading, error } = useAsyncData(
        getWeathers,
        "Impossible de récupérer les météos."
    );

    return { weathers: data ?? [], loading, error };
}