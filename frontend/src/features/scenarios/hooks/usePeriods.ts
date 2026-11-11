import { useCallback, useState, useEffect } from 'react';
import { useAsyncData } from "../../../shared/hook/useAsyncData.ts";
import { getScenarioPeriods, savePeriods as savePeriodsRequest } from "../services/periodsService.ts"
import type { PeriodFormData, Period } from "../types/scenario.types.ts";

// export function useScenarioPeriods(scenarioId: number | null) {
//     const fetchPeriods = useCallback(
//         () => {
//             if (scenarioId === null) {
//                 return Promise.resolve([]);
//             }

//             return getScenarioPeriods(scenarioId);
//         },
//         [scenarioId]
//     );

//     return useAsyncData(
//         fetchPeriods,
//         "Impossible de récupérer les périodes du scénario."
//     );
// }

export function usePeriods(scenarioId: number | null, scenarioDateStart: string | null) {
    const [periods, setPeriods] = useState<PeriodFormData[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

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
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        void load();

        return () => {
            isMounted = false;
        };
    }, [fetchPeriods]);

    const updatePeriod = useCallback(
        (periodId: number, field: keyof PeriodFormData, value: number) => {
            setPeriods(current =>
                current.map(period =>
                    period.id === periodId
                        ? { ...period, [field]: value }
                        : period
                )
            );
        },
        []
    );

    const savePeriods = useCallback(async () => {
        if (scenarioId === null || !scenarioDateStart) return;

        setIsSaving(true);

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

        } finally {
            setIsSaving(false);
        }
    }, [scenarioId, scenarioDateStart, periods]);

    return {
        periods,
        isLoading,
        isSaving,
        updatePeriod,
        savePeriods,
    };
}