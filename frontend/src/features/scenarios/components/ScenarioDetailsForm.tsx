import Button from "@/shared/components/button/Button.tsx";
import type { Scenario, NewScenario } from "../types/scenario.types.ts";
import './ScenarioForm.css';


interface ScenarioDetailsFormProps {
    scenario: Scenario | null;
    scenarioEndDate: string | null;
    onFieldChange: (field: keyof Scenario, value: string) => void;
    newScenario?: NewScenario;
    isAddingScenario?: boolean;
    onNewScenarioChange?: (field: keyof NewScenario, value: string) => void;
    onDeleteScenario?: (scenarioId: number) => void;
}


export default function ScenarioDetailsForm({
    scenario,
    scenarioEndDate,
    onFieldChange,
    newScenario,
    isAddingScenario,
    onNewScenarioChange,
    onDeleteScenario
}: ScenarioDetailsFormProps) {
    const isPredefined = scenario?.userId == null && !isAddingScenario;

    const handleChange = (field: keyof NewScenario, value: string) => {
        if (isAddingScenario) {
            onNewScenarioChange?.(field, value);
        } else {
            onFieldChange(field as keyof Scenario, value);
        }
    };

    return (
        <div className="overflow-x-auto rounded-lg">
            <section className={`scenario-form-section ${isAddingScenario ? 'scenario-form-section-new' : ''}`}>
                <div className="scenario-form-fields flex items-center justify-end">
                    {!isPredefined && !isAddingScenario && scenario && onDeleteScenario && (
                        <Button
                            variant="delete"
                            onClick={() => {
                                if (window.confirm("Voulez-vous vraiment supprimer ce scénario ?")) {
                                    onDeleteScenario(scenario.id);
                                }
                            }}
                        >
                            Supprimer
                        </Button>
                    )}
                </div>
                <div className="scenario-form-fields">


                    <div className="scenario-field w-1/3">
                        <label htmlFor="name" className="scenario-field-label">
                            Nom
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={isAddingScenario ? newScenario?.name ?? "" : scenario?.name ?? ""}
                            onChange={(event) => handleChange("name", event.target.value)}
                            className="scenario-field-input"
                            placeholder="Nom du scénario"
                            required
                            {...(isPredefined && { readOnly: true })}
                        />
                    </div>

                    <div className="scenario-field w-1/3">
                        <label htmlFor="date_start" className="scenario-field-label">
                            Date de début
                        </label>

                        <input
                            id="date_start"
                            name="date_start"
                            type="datetime-local"
                            value={isAddingScenario ? newScenario?.dateStart : scenario?.dateStart ? scenario.dateStart.slice(0, 16) : ""}
                            onChange={(event) => handleChange("dateStart", event.target.value)}
                            className="scenario-field-input"
                            placeholder="2024-06-01 00:00"
                            required
                            {...(isPredefined && { readOnly: true })}
                        />
                    </div>

                    <div className="scenario-field w-1/3">
                        <label htmlFor="date_end" className="scenario-field-label">
                            Date de fin (calculée)
                        </label>

                        <input
                            id="date_end"
                            name="date_end"
                            type="datetime-local"
                            value={isAddingScenario ? "" : scenarioEndDate ? scenarioEndDate.slice(0, 16) : ""}
                            className="scenario-field-input"
                            placeholder="2024-06-01 00:00"
                            readOnly
                        />
                    </div>
                </div>

                <div className="scenario-form-fields">
                    <div className="scenario-field w-full">
                        <label htmlFor="description" className="scenario-field-label">
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={isAddingScenario ? newScenario?.description ?? "" : scenario?.description ?? ""}
                            onChange={(event) => handleChange("description", event.target.value)}
                            className="scenario-field-input"
                            placeholder="Description du scénario"
                            {...(isPredefined && { readOnly: true })}
                        />
                    </div>
                </div>

                {isPredefined && !isAddingScenario && (
                    <div className="rounded-xl border border-blue-500/40 bg-blue-950/40 px-4 py-3 text-sm text-blue-200">
                        Ce scénario est prédéfini et ne peut pas être modifié.
                    </div>
                )}
            </section>
        </div>
    );
}