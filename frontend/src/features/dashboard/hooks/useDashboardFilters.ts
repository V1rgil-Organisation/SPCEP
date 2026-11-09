import {useCallback, useEffect, useState} from 'react';
import {API_ENDPOINTS} from '../../../config/env';
import {getDashboardOptions} from '../services/dashboard.service';
import type {DashboardFilter, DashboardOption} from '../types/dashboard.types';

const INITIAL_FILTERS: DashboardFilter[] = [
    {title: 'Scenarios', options: ['Option A', 'Option B', 'Option C'], selected: null},
    {title: 'Charge sur le serveur', options: ['Faible', 'Moyenne', 'Forte'], selected: null},
    {title: 'Installation', options: [], selected: null},
];

export function useDashboardFilters() {
    const [filters, setFilters] = useState(INITIAL_FILTERS);

    useEffect(() => {
        const loadOptions = async (title: string, endpoint: string) => {
            try {
                const options = await getDashboardOptions(endpoint);
                setFilters((current) => current.map((filter) =>
                    filter.title === title ? {...filter, options} : filter
                ));
            } catch (error) {
                console.error(`Impossible de charger les options « ${title} ».`, error);
            }
        };

        void loadOptions('Installation', API_ENDPOINTS.INSTALLATIONS);
        void loadOptions('Scenarios', API_ENDPOINTS.SCENARIOS);
    }, []);

    const selectOption = useCallback((filterTitle: string, option: DashboardOption) => {
        setFilters((current) => current.map((filter) =>
            filter.title === filterTitle ? {...filter, selected: option} : filter
        ));
    }, []);

    return {filters, selectOption};
}
