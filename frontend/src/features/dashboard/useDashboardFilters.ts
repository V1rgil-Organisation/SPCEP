import {useEffect, useRef, useState} from 'react';
import {API_ENDPOINTS} from '@/config/env';
import {getDashboardOptions} from './dashboard.service';
import {getSettings, saveSettings} from '@/features/settings/settings.service';
import type {Coordinates, DashboardOption, DashboardParameters, ServerLoad} from './dashboard.types';

const INITIAL_SERVER_LOAD: ServerLoad = {connectionCost: 0.001, idle: 100};
const INITIAL_COORDINATES: Coordinates = {longitude: 0, latitude: 0};
const INITIAL_PARAMETERS: DashboardParameters = {...INITIAL_COORDINATES, ...INITIAL_SERVER_LOAD};

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : 'Une erreur inattendue est survenue.';
}

function useOptionList(endpoint: string, includeRealTime = false) {
    const [options, setOptions] = useState<DashboardOption[]>([]);
    const [selectedId, setSelectedId] = useState<number | null>(null);

    useEffect(() => {
        let ignore = false;

        getDashboardOptions(endpoint)
            .then((data) => {
                if (ignore) return;
                const list = includeRealTime ? [{id: -1, name: "Temps réel"}, ...data] : data;
                setOptions(list);
                setSelectedId(list[0]?.id ?? null);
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
    const scenarios = useOptionList(API_ENDPOINTS.SCENARIOS, false);
    const [serverLoad, setServerLoad] = useState(INITIAL_SERVER_LOAD);
    const [coordinates, setCoordinates] = useState(INITIAL_COORDINATES);
    const [preferencesLoaded, setPreferencesLoaded] = useState(false);
    const [preferenceError, setPreferenceError] = useState<string | null>(null);
    const parametersRef = useRef(INITIAL_PARAMETERS);
    const pendingSaveRef = useRef<Promise<void>>(Promise.resolve());

    useEffect(() => {
        let ignore = false;

        getSettings()
            .then((parameters) => {
                if (ignore) return;
                const loadedParameters: DashboardParameters = {
                    longitude: Number(parameters.longitude),
                    latitude: Number(parameters.latitude),
                    connectionCost: Number(parameters.connectionCost),
                    idle: Number(parameters.idle),
                };
                parametersRef.current = loadedParameters;
                setCoordinates({longitude: loadedParameters.longitude, latitude: loadedParameters.latitude});
                setServerLoad({connectionCost: loadedParameters.connectionCost, idle: loadedParameters.idle});
            })
            .catch((error: unknown) => {
                if (!ignore) setPreferenceError(getErrorMessage(error));
            })
            .finally(() => {
                if (!ignore) setPreferencesLoaded(true);
            });

        return () => {
            ignore = true;
        };
    }, []);

    const saveParameters = (parameters: DashboardParameters) => {
        parametersRef.current = parameters;
        setCoordinates({longitude: parameters.longitude, latitude: parameters.latitude});
        setServerLoad({connectionCost: parameters.connectionCost, idle: parameters.idle});
        setPreferenceError(null);
        const request = pendingSaveRef.current.then(() => saveSettings(parameters));
        pendingSaveRef.current = request.catch((error: unknown) => {
            setPreferenceError(getErrorMessage(error));
        });
    };

    const onFilterChangeCloseServerLoad = (load: ServerLoad) =>
        saveParameters({...parametersRef.current, ...load});

    const onFilterChangeCloseCoordinates = (nextCoordinates: Coordinates) =>
        saveParameters({...parametersRef.current, ...nextCoordinates});

    return {
        installations,
        scenarios,
        serverLoad,
        coordinates,
        preferencesLoaded,
        preferenceError,
        onFilterChangeCloseServerLoad,
        onFilterChangeCloseCoordinates,
    };
}