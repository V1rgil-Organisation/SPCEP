import type {Scenario} from '../types/scenario.types';
import "./ScenarioList.css";

interface ScenariosListProps {
    scenarios: Scenario[];
    selectedScenario: Scenario | null;
    onSelectScenario: (scenario: Scenario) => void;
}

export default function ScenariosList({
                                          scenarios,
                                          selectedScenario,
                                          onSelectScenario
                                      }: ScenariosListProps) {

    if (scenarios.length === 0) {
        return (
            <p className="scenario-list-empty">
                Aucun scénario disponible.
            </p>
        );
    }

    return (
        <div className="scenario-list">
            <span className="scenario-list-count">
                {scenarios.length} scénarios disponibles
            </span>


            <div className="scenario-list-items">
                {scenarios.map((scenario) => {
                    const isSelected =
                        scenario.id === selectedScenario?.id;

                    return (
                        <div
                            key={scenario.id}
                            onClick={() => onSelectScenario(scenario)}
                            className={`scenario-list-item ${isSelected ? "is-selected" : ""}`}
                            aria-selected={isSelected}
                        >
                            <h3 className="scenario-list-item-title">
                                {scenario.name}
                            </h3>

                            {scenario.description && (
                                <p className="scenario-list-item-description">
                                    {scenario.description}
                                    {/* TODO: durée scénario */}
                                    {/* TODO: nombre de période */}
                                </p>
                            )}


                            {scenario.userId == null && (
                                <span className="scenario-list-item-badge">
                                    Prédéfini
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}