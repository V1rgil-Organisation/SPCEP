import { useCallback, useEffect, useState } from 'react';
import { getScenarios, saveScenarios as saveScenarioRequest } from '../services/scenariosService';
import type { Scenario, } from '../types/scenario.types';
import { type FeedbackMessageData, FeedbackMessageType } from '../../../shared/components/feedback-message'


function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }

    return 'Une erreur inattendue est survenue.';
}

export default function useScenarios(selectedScenario: Scenario) {
    const [values, setValues] = useState<Scenario>(selectedScenario);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<FeedbackMessageData | null>(null);

    useEffect(() => {
        let isMounted = true;

        async function loadScenarios() {
            try {
                const scenarios = await getScenarios();

                if (!isMounted) {
                    return;
                }

                setValues({
                    id: scenarios.id == null
                        ? ''
                        : String(scenarios.id),
                    name: scenarios.name == null
                        ? ''
                        : String(scenarios.name),
                    description: scenarios.description == null
                        ? ''
                        : String(scenarios.description),
                    date_start: scenarios.date_start == null
                        ? ''
                        : String(scenarios.date_start),
                    userId: scenarios.userId == null
                        ? ''
                        : Number(scenarios.userId),
                });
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

    const updateField = useCallback(
        (field: keyof Scenario, value: string) => {
            setValues((currentValues) => ({
                ...currentValues,
                [field]: value,
            }));

            setMessage(null);
        },
        [],
    );

    const saveScenario = useCallback(async () => {
        const id = Number(values.id);
        const name = String(values.name);
        const description = String(values.description);
        const date_start = String(values.date_start);
        const userId = Number(values.userId);

        const scenario: Scenario = {
            id,
            name,
            description,
            date_start,
            userId,
        };

        setIsSaving(true);
        setMessage(null);

        try {
            await saveScenarioRequest(scenario);

            setMessage({
                text: 'Scénario sauvegardé.',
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
    }, [values]);

    return {
        values,
        isLoading,
        isSaving,
        message,
        updateField,
        saveScenario,
    };
}