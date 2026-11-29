import {useEffect, useState} from 'react';
import {API_ENDPOINTS} from '@/config/env';
import {getDashboardOptions} from './dashboard.service';
import type {DashboardOption, ServerLoad} from './dashboard.types';

const INITIAL_SERVER_LOAD: ServerLoad = {connectionCost: 0.001, idle: 100};

function useOptionList(endpoint: string) {
    const [options, setOptions] = useState<DashboardOption[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    useEffect(() => {
        let ignore = false;

        getDashboardOptions(endpoint)
            .then((data) => {
                if (ignore) return;
                setOptions(data);
                setSelectedId(data[0]?.id ?? null);
            })
            .catch((error) => console.error(`Impossible de charger les options (${endpoint}).`, error));

        return () => {
            ignore = true;
        };
    }, [endpoint]);

    return {
        options,
        selected: options.find((option) => option.id === selectedId) ?? null,
        select: (option: DashboardOption) => setSelectedId(option.id),
    };
}

export function useDashboardFilters() {
    const installations = useOptionList(API_ENDPOINTS.INSTALLATIONS);
    const scenarios = useOptionList(API_ENDPOINTS.SCENARIOS);
    const [serverLoad, setServerLoad] = useState(INITIAL_SERVER_LOAD);

    return {installations, scenarios, serverLoad, setServerLoad};
}