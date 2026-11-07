import React from "react";
import type { Scenario, Period } from "../types/scenario.types";
import type { FeedbackMessageData } from "../../../shared/components/feedback-message";
import ScenarioDetailsForm from "./ScenarioDetailsForm";
import PeriodForm from "./PeriodForm";
import { FeedbackMessage } from "../../../shared/components/feedback-message";
import './ScenarioForm.css';


interface ScenarioFormProps {
    scenario: Scenario;
    periods: Period[] | null;
    isLoading: boolean;
    isSaving: boolean;
    message: FeedbackMessageData | null;
    onFieldChange: (field: keyof Scenario, value: string) => void;
    onSave: () => Promise<void>;
}


export default function ScenarioForm({
    scenario,
    periods,
    isLoading,
    isSaving,
    message,
    onFieldChange,
    onSave
}: ScenarioFormProps) {

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        await onSave();
    }

    return (
        <div className="overflow-x-auto rounded-lg mt-6">
            <form className="scenario-form" onSubmit={handleSubmit}>
                <ScenarioDetailsForm
                    scenario={scenario}
                    scenarioEndDate={periods?.at(-1)?.dateEnd ?? null}
                    onFieldChange={onFieldChange}
                />

                <PeriodForm
                    scenarioDateStart={scenario.dateStart}
                    periods={periods}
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