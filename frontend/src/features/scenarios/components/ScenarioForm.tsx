import React, { useEffect } from "react";
import { useState } from 'react';
import type { Scenario, PeriodFormData, NewPeriod, NewScenario } from "../types/scenario.types";
import type { FeedbackMessageData } from "../../../shared/components/feedback-message";
import ScenarioDetailsForm from "./ScenarioDetailsForm";
import PeriodForm from "./PeriodForm";
import { FeedbackMessage } from "../../../shared/components/feedback-message";
import Button from "../../../shared/components/button/Button";
import './ScenarioForm.css';


interface ScenarioFormProps {
    scenario: Scenario;
    isCreating: boolean;
    onStartCreating: () => void;
    onCancelCreating: () => void;
    periods: PeriodFormData[] | null;
    isLoading: boolean;
    isSaving: boolean;
    message: FeedbackMessageData | null;
    onFieldChange: (field: keyof Scenario, value: string) => void;
    onPeriodChange: (periodId: number, field: keyof PeriodFormData, value: number) => void;
    onWeatherChange: (periodId: number, weatherId: number, weatherWeight: number) => void;
    onMovePeriod: (periodId: number, direction: 'up' | 'down') => void;
    onAddScenario: (scenario: NewScenario) => void;
    onAddPeriod: (period: NewPeriod) => Promise<void>;
    onDeletePeriod: (periodId: number) => Promise<void>; 
    onSave: () => Promise<void>;
}


export default function ScenarioForm({
    scenario,
    isCreating,
    onStartCreating,
    onCancelCreating,
    periods,
    isLoading,
    isSaving,
    message,
    onFieldChange,
    onPeriodChange,
    onWeatherChange,
    onMovePeriod,
    onAddScenario,
    onAddPeriod,
    onDeletePeriod,
    onSave
}: ScenarioFormProps) {
    const [isAddingPeriod, setIsAddingPeriod] = useState(false);

    const [newScenario, setNewScenario] = useState<NewScenario>({
        name: '',
        dateStart: '',
        description: '',
    });

    function handleNewScenarioChange(field: keyof NewScenario, value: string) {
        setNewScenario(current => ({
            ...current,
            [field]: value
        }));
    }

    function handleCancelCreating() {
        setNewScenario({
            name: '',
            dateStart: '',
            description: '',
        });

        onCancelCreating();
    }

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        await onSave();
    }

    useEffect(() => {
        setIsAddingPeriod(false);
    }, [scenario.id]);


    return (
        <div className="overflow-x-auto rounded-lg">
            <form className="scenario-form" onSubmit={handleSubmit}>
                <div className="flex justify-end mt-6 gap-3">
                    {isCreating && (
                        <Button onClick={handleCancelCreating}>
                            Annuler
                        </Button>
                    )}

                    {isCreating && (
                        <button
                            type="button"
                            onClick={() => onAddScenario(newScenario)}
                            className="scenario-form-submit"
                        >
                            Ajouter
                        </button>
                    )}

                    {!isCreating && (
                        <Button onClick={onStartCreating}>
                            <span>+</span>
                            Nouveau scénario
                        </Button>
                    )}
                </div>

                <ScenarioDetailsForm
                    scenario={scenario}
                    scenarioEndDate={periods?.at(-1)?.dateEnd ?? null}
                    onFieldChange={onFieldChange}
                    newScenario={newScenario}
                    isAddingScenario={isCreating}
                    onNewScenarioChange={handleNewScenarioChange}
                />

                {!isCreating && (
                    <>
                        {scenario.userId != null && (
                            <div className="flex justify-end mt-6">
                                <Button onClick={() => setIsAddingPeriod(true)}>
                                    <span>+</span>
                                    Nouvelle période
                                </Button>
                            </div>
                        )}

                        <PeriodForm
                            userId={scenario.userId}
                            periods={periods}
                            onPeriodChange={onPeriodChange}
                            onWeatherChange={onWeatherChange}
                            onMovePeriod={onMovePeriod}
                            isAddingPeriod={isAddingPeriod}
                            onDeletePeriod={onDeletePeriod}
                            onAddPeriod={async (period) => {
                                try {
                                    await onAddPeriod(period);
                                    setIsAddingPeriod(false);
                                } catch { }
                            }}
                            onCancelAdd={() => setIsAddingPeriod(false)}
                        />

                        {message && <FeedbackMessage message={message} />}

                        {
                            scenario?.userId != null && (
                                <div className="scenario-form-actions">
                                    <button type="submit" className="scenario-form-submit" disabled={isSaving || isLoading}>
                                        Enregistrer les paramètres
                                    </button>
                                </div>
                            )
                        }
                    </>
                )
                }
            </form >
        </div >
    );
}