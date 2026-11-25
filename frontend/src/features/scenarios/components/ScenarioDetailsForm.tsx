import type { Scenario } from "../types/scenario.types.ts";
import './ScenarioForm.css';


interface ScenarioDetailsFormProps {
    scenario: Scenario | null;
    scenarioEndDate: string | null;
    onFieldChange: (field: keyof Scenario, value: string) => void;
}


export default function ScenarioDetailsForm({
    scenario,
    scenarioEndDate,
    onFieldChange,
}: ScenarioDetailsFormProps) {
    return (
        <div className="overflow-x-auto rounded-lg mt-6">
            <section className="scenario-form-section">
                <div className="scenario-form-fields">
                    <div className="scenario-field w-1/3">
                        <label htmlFor="name" className="scenario-field-label">
                            Nom
                        </label>

                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={scenario?.name || ""}
                            onChange={(event) => onFieldChange("name", event.target.value)}
                            className="scenario-field-input"
                            placeholder="Nom du scénario"
                            required
                            {...scenario?.userId == null && { readOnly: true }}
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
                            value={scenario?.dateStart ? scenario.dateStart.slice(0, 16) : ""}
                            onChange={(event) => onFieldChange("dateStart", event.target.value)}
                            className="scenario-field-input"
                            placeholder="2024-06-01 00:00"
                            required
                            {...scenario?.userId == null && { readOnly: true }}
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
                            value={scenarioEndDate ? scenarioEndDate.slice(0,16) : ""}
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
                            value={scenario?.description || ""}
                            onChange={(event) => onFieldChange("description", event.target.value)}
                            className="scenario-field-input"
                            placeholder="Description du scénario"
                            {...scenario?.userId == null && { readOnly: true }}
                        />
                    </div>
                </div>

                {scenario?.userId == null && (
                    <div className="rounded-xl border border-blue-500/40 bg-blue-950/40 px-4 py-3 text-sm text-blue-200">
                        Ce scénario est prédéfini et ne peut pas être modifié.
                    </div>
                )}
            </section>
        </div>
    );
}