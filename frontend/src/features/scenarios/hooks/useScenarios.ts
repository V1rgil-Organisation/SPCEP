import { useCallback, useEffect, useState } from 'react';
import {
    getScenarios,
    saveScenario as saveScenarioRequest,
    addScenario as addScenarioRequest,
    deleteScenario as deleteScenarioRequest
} from '../services/scenario.service';
import type { NewScenario, Scenario, } from '../types/scenario.types';
import { type FeedbackMessageData, FeedbackMessageType } from '../../../shared/components/feedback-message'


function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    return 'Une erreur inattendue est survenue.';
}

export default function useScenarios() {
    const [scenarios, setScenarios] = useState<Scenario[]>([]);
    const [selectedScenario, setSelectedScenario] = useState<Scenario | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<FeedbackMessageData | null>(null);

    const fetchScenarios = useCallback(async () => {
        try {
            const scenarios = await getScenarios();

            setScenarios(scenarios);

            return scenarios;
        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });

            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        let isMounted = true;

        async function loadScenarios() {
            try {
                const scenarios = await getScenarios();

                if (!isMounted) {
                    return;
                }

                setScenarios(scenarios);
                if (scenarios.length > 0) {
                    setSelectedScenario(scenarios[0]);
                }
            } catch (error: unknown) {
                if (!isMounted) {
                    return;
                }

                setMessage({
                    text: getErrorMessage(error),
                    type: FeedbackMessageType.ERROR,
                });
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        }

        void loadScenarios();

        return () => {
            isMounted = false;
        };
    }, []);

    const selectScenario = useCallback((id: number) => {
        const selected = scenarios.find(s => s.id === id);

        if (selected) {
            setSelectedScenario({ ...selected });
            setMessage(null);
        }
    }, [scenarios]);

    const updateField = useCallback(
        (field: keyof Scenario, value: string) => {
            setSelectedScenario(current => {
                if (!current) return current;

                return {
                    ...current,
                    [field]: value,
                };
            });

            setMessage(null);
        },
        [],
    );

    const addScenario = useCallback(async (scenario: NewScenario) => {
        setMessage(null);

        try {
            const scenarioToAdd = {
                ...scenario,
                dateStart: new Date(scenario.dateStart).toISOString(),
            };

            const createdScenario = await addScenarioRequest(scenarioToAdd);
            const updatedScenarios = await fetchScenarios();
            const newSelectedScenario = updatedScenarios.find(s => s.id === createdScenario.id);

            if (newSelectedScenario) {
                setSelectedScenario(newSelectedScenario);
            }

            setMessage({
                text: 'Scénario ajouté avec succès.',
                type: FeedbackMessageType.SUCCESS,
            });
        } catch (error) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
            throw error;
        }
    }, [fetchScenarios, selectScenario]);

    const deleteScenario = useCallback(async (scenarioId: number) => {
        setMessage(null);

        try {
            await deleteScenarioRequest(scenarioId);
            const updatedScenarios = await getScenarios();
            setScenarios(updatedScenarios);

            if (selectedScenario?.id === scenarioId) {
                setSelectedScenario(updatedScenarios[0] ?? null);
            }
        } catch (error) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
        }
    }, [selectedScenario]);

    const saveScenario = useCallback(async () => {
        if (!selectedScenario) return;

        setIsSaving(true);
        setMessage(null);

        try {
            const scenarioToSave = {
                ...selectedScenario,
                dateStart: selectedScenario.dateStart ? (selectedScenario.dateStart).slice(0, 16) + ':00Z' : null
            };

            await saveScenarioRequest(scenarioToSave);

            setScenarios(current =>
                current.map(s =>
                    s.id === selectedScenario.id
                        ? selectedScenario
                        : s
                )
            );

            setMessage({
                text: 'Scenario sauvegardé.',
                type: FeedbackMessageType.SUCCESS,
            });
        } catch (error: unknown) {
            setMessage({
                text: getErrorMessage(error),
                type: FeedbackMessageType.ERROR,
            });
        } finally {
            setIsSaving(false);
        }
    }, [selectedScenario]);

    return {
        scenarios,
        selectedScenario,
        isLoading,
        isSaving,
        message,
        selectScenario,
        updateField,
        addScenario,
        deleteScenario,
        saveScenario,
    };
}