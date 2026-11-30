import React from "react";
import { useState } from 'react';
import type { Scenario, PeriodFormData, NewPeriod } from "../types/scenario.types";
import type { FeedbackMessageData } from "../../../shared/components/feedback-message";
import ScenarioDetailsForm from "./ScenarioDetailsForm";
import PeriodForm from "./PeriodForm";
import { FeedbackMessage } from "../../../shared/components/feedback-message";
import Button from "../../../shared/components/button/Button";
import './ScenarioForm.css';


interface ScenarioFormProps {
    scenario: Scenario;
    periods: PeriodFormData[] | null;
    isLoading: boolean;
    isSaving: boolean;
    message: FeedbackMessageData | null;
    onFieldChange: (field: keyof Scenario, value: string) => void;
    onPeriodChange: (periodId: number, field: keyof PeriodFormData, value: number) => void;
    onWeatherChange: (periodId: number, weatherId: number, weatherWeight: number) => void;
    onMovePeriod: (periodId: number, direction: 'up' | 'down') => void;
    onAddScenario: () => void;
    onAddPeriod: (period: NewPeriod) => Promise<void>;
    onSave: () => Promise<void>;
}


export default function ScenarioForm({
    scenario,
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
    onSave
}: ScenarioFormProps) {

    const [isAddingPeriod, setIsAddingPeriod] = useState(false);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        await onSave();
    }

    return (
        <div className="overflow-x-auto rounded-lg">
            <form className="scenario-form" onSubmit={handleSubmit}>
                <div className="flex justify-end mt-6">
                    <Button onClick={onAddScenario}>
                        <span>+</span>
                        Nouveau scénario
                    </Button>
                </div>

                <ScenarioDetailsForm
                    scenario={scenario}
                    scenarioEndDate={periods?.at(-1)?.dateEnd ?? null}
                    onFieldChange={onFieldChange}
                />

                <div className="flex justify-end mt-6">
                    <Button onClick={() => setIsAddingPeriod(true)}>
                        <span>+</span>
                        Nouvelle période
                    </Button>
                </div>

                <PeriodForm
                    userId={scenario.userId}
                    periods={periods}
                    onPeriodChange={onPeriodChange}
                    onWeatherChange={onWeatherChange}
                    onMovePeriod={onMovePeriod}
                    isAddingPeriod={isAddingPeriod}
                    onAddPeriod={async (period) => {
                        await onAddPeriod(period);
                        setIsAddingPeriod(false);
                    }}
                    onCancelAdd={() => setIsAddingPeriod(false)}
                />

                {scenario?.userId != null && (
                    <div className="scenario-form-actions">
                        <button type="submit" className="scenario-form-submit" disabled={isSaving || isLoading}>
                            Enregistrer les paramètres
                        </button>
                    </div>
                )}

                {message && <FeedbackMessage message={message} />}
            </form>
        </div>
    );
}