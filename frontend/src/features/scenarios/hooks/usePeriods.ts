import { useCallback, useState, useEffect } from 'react';
import {
    getScenarioPeriods,
    savePeriods as savePeriodsRequest,
    addPeriod as addPeriodRequest,
    deletePeriod as deletePeriodRequest
} from "../services/periodsService.ts"
import type { NewPeriod, PeriodFormData } from "../types/scenario.types.ts";
import { type FeedbackMessageData, FeedbackMessageType } from '../../../shared/components/feedback-message'
import { useWeathers } from './useWeathers.ts';

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    return 'Une erreur inattendue est survenue.';
}

export function usePeriods(scenarioId: number | null, scenarioDateStart: string | null) {
    const [periods, setPeriods] = useState<PeriodFormData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<FeedbackMessageData | null>(null);
    const { weathers } = useWeathers();

    const fetchPeriods = useCallback(async () => {
        if (scenarioId === null || !scenarioDateStart) {
            setPeriods([]);
            return;
        }

        const data = await getScenarioPeriods(scenarioId);

        let previousDate = new Date(scenarioDateStart);

        const formattedPeriods = data.map(period => {
            const endDate = new Date(period.dateEnd);

            const durationInHours =
                (endDate.getTime() - previousDate.getTime()) / 3600000;

            const weeks = Math.floor(durationInHours / 168);
            const days = Math.floor((durationInHours % 168) / 24);
            const hours = Math.floor(durationInHours % 24);

            previousDate = endDate;

            return { ...period, weeks, days, hours };
        });

        setPeriods(formattedPeriods);
    }, [scenarioId, scenarioDateStart]);


    useEffect(() => {
        let isMounted = true;

        const load = async () => {
            setIsLoading(true);

            try {
                await fetchPeriods();
            } catch (error) {
                console.error(error);
                setMessage({
                    text: getErrorMessage(error),
                    type: FeedbackMessageType.ERROR,
                });
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        void load();

        return () => {
            isMounted = false;
        };
    }, [fetchPeriods]);

    const updateWeatherApplication = useCallback(
        (periodId: number, weatherId: number, weatherWeight: number) => {
            setPeriods(current =>
                current.map(period => {
                    if (period.id !== periodId) return period;

                    if (weatherWeight === 0) {
                        return {
                            ...period,
                            weatherApplications: period.weatherApplications.filter(
                                application => application.weather.id !== weatherId
                            )
                        };
                    }

                    const existingApplication = period.weatherApplications.find(
                        application => application.weather.id === weatherId
                    );

                    let weatherApplications;

                    if (existingApplication) {
                        weatherApplications = period.weatherApplications.map(application =>
                            application.weather.id === weatherId
                                ? { ...application, weatherWeight }
                                : application
                        );
                    } else {
                        const weather = weathers.find(w => w.id === weatherId);

                        if (!weather) return period;

                        weatherApplications = [
                            ...period.weatherApplications,
                            { weather, weatherWeight }
                        ];
                    }

                    return {
                        ...period,
                        weatherApplications
                    };
                })
            );

            setMessage(null);
        },
        [weathers]
    );

    const updatePeriod = useCallback(
        (periodId: number, field: keyof PeriodFormData, value: number) => {
            setPeriods(current =>
                current.map(period =>
                    period.id === periodId
                        ? { ...period, [field]: value }
                        : period
                )
            );

            setMessage(null);
        },
        []
    );

    const movePeriod = useCallback((periodId: number, direction: 'up' | 'down') => {
        setPeriods(current => {
            const index = current.findIndex(period => period.id === periodId);
            if (index === -1) return current;

            const newIndex = direction === 'up' ? index - 1 : index + 1;
            if (newIndex < 0 || newIndex >= current.length) return current;

            const updatedPeriods = [...current];

            [updatedPeriods[index], updatedPeriods[newIndex]] = [updatedPeriods[newIndex], updatedPeriods[index]];

            setMessage(null);
            return updatedPeriods;
        });
    }, []);

    const addPeriod = useCallback(async (period: NewPeriod) => {
        if (scenarioId === null || scenarioDateStart === null) return;
        setMessage(null);

        if (period.weeks === 0 && period.days === 0 && period.hours === 0) {
            setMessage({
                text: 'La durée de la période doit être supérieure à zéro.',
                type: FeedbackMessageType.ERROR,
            });
            throw new Error('Durée de période nulle.');
        }

        try {
            const lastPeriod = periods.at(-1);
            const dateStart = lastPeriod?.dateEnd ?? scenarioDateStart;
            const dateEnd = new Date(dateStart);

            dateEnd.setDate(dateEnd.getDate() + period.weeks * 7 + period.days);
            dateEnd.setHours(dateEnd.getHours() + period.hours);

            const { weeks, days, hours, ...periodData } = period;

            await addPeriodRequest(scenarioId, {
                ...periodData,
                scenarioId,
                dateEnd: dateEnd.toISOString(),
            });
            await fetchPeriods();
        } catch (error) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
            throw error;
        }
    }, [scenarioId, periods, fetchPeriods]);

    const deletePeriod = useCallback(async (periodId: number) => {
        if (scenarioId === null) return;
        setMessage(null);

        try {
            await deletePeriodRequest(scenarioId, periodId);
            await fetchPeriods();
        } catch (error) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
        }
    }, [scenarioId, fetchPeriods]);

    const savePeriods = useCallback(async () => {
        if (scenarioId === null || !scenarioDateStart) return;

        setIsSaving(true);
        setMessage(null);

        try {
            let previousDate = new Date(scenarioDateStart);

            const periodsToSave = periods.map(period => {
                const dateEnd = new Date(previousDate);

                dateEnd.setDate(dateEnd.getDate() + period.weeks * 7 + period.days);
                dateEnd.setHours(dateEnd.getHours() + period.hours);

                previousDate = dateEnd;

                const { weeks, days, hours, ...periodData } = period;

                return {
                    ...periodData,
                    dateEnd: dateEnd.toISOString(),
                };
            });

            await savePeriodsRequest(scenarioId, periodsToSave);
            await fetchPeriods();

        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
        } finally {
            setIsSaving(false);
        }
    }, [scenarioId, scenarioDateStart, periods]);

    return {
        periods,
        isLoading,
        isSaving,
        message,
        updateWeatherApplication,
        updatePeriod,
        movePeriod,
        addPeriod,
        deletePeriod,
        savePeriods,
    };
}