import { useCallback, useEffect, useState } from 'react';
import { API_ENDPOINTS } from '../../../config/env';
import { getDashboardOptions } from '../services/dashboard.service';
import type { DashboardFilter, ServerLoad, DashboardOption } from '../types/dashboard.types';

const FALLBACK_OPTION: DashboardOption = 'Aucune option disponible';

const INITIAL_FILTERS: DashboardFilter[] = [
    { title: 'Installation', options: [FALLBACK_OPTION], selected: FALLBACK_OPTION },
    { title: 'Scenarios', options: [FALLBACK_OPTION], selected: FALLBACK_OPTION },
    { title: 'Charge sur le serveur', options: [FALLBACK_OPTION], selected: FALLBACK_OPTION }
];

const INITIAL_SERVER_LOAD: ServerLoad = {
    connectionCost: 0.001,
    idle: 100,
    forecastDays: 1
};

export function useDashboardFilters() {
    const [filters, setFilters] = useState(INITIAL_FILTERS);
    const [serverLoad, setServerLoad] = useState<ServerLoad>(INITIAL_SERVER_LOAD);

    useEffect(() => {
        const loadOptions = async (title: string, endpoint: string) => {
            try {
                const options = await getDashboardOptions(endpoint);

                const finalOptions = title === 'Scenarios'
                    ? ['Temps réel', ...options]
                    : options;

                setFilters((current) => current.map((filter) =>
                    filter.title === title
                        ? {
                            ...filter,
                            options: finalOptions.length > 0 ? finalOptions : [FALLBACK_OPTION],
                            selected: finalOptions[0] ?? FALLBACK_OPTION
                        }
                        : filter
                ));
            } catch (error) {
                console.error(`Impossible de charger les options « ${title} ».`, error);
                setFilters((current) => current.map((filter) =>
                    filter.title === title
                        ? {
                            ...filter,
                            options: title === 'Scenarios'
                                ? ['Temps réel']
                                : [FALLBACK_OPTION],
                            selected: title === 'Scenarios'
                                ? 'Temps réel'
                                : FALLBACK_OPTION
                        }
                        : filter
                ));
            }
        };

        void loadOptions('Installation', API_ENDPOINTS.INSTALLATIONS);
        void loadOptions('Scenarios', API_ENDPOINTS.SCENARIOS);
    }, []);

    const selectOption = useCallback((filterTitle: string, option: DashboardOption) => {
        setFilters((current) => current.map((filter) =>
            filter.title === filterTitle ? { ...filter, selected: option } : filter
        ));
    }, []);

    const updateServerLoad = useCallback((range: ServerLoad) => {
        setServerLoad(range);
    }, []);

    return { filters, selectOption, serverLoad, updateServerLoad };
}
