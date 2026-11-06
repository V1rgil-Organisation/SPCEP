import type { Scenario } from '../types/scenario.types';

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
            <p className="mt-6 text-white/70">
                Aucun scénario disponible.
            </p>
        );
    }

    return (
        <div className="mt-6 max-h-[calc(100vh-180px)] overflow-x-auto rounded-lg pr-4">
            <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/60">
                {scenarios.length} scénarios disponibles
            </span>


            <div className="mt-6 flex flex-col gap-3">
                {scenarios.map((scenario) => {
                    const isSelected =
                        scenario.id === selectedScenario?.id;

                    return (
                        <div
                            key={scenario.id}
                            onClick={() => onSelectScenario(scenario)}
                            className={`cursor-pointer rounded-lg px-6 py-4 transition-colors ${isSelected
                                ? "bg-white/15 border-l-4 border-l-blue-200"
                                : "bg-white/5 hover:bg-white/10"
                                }`}
                            aria-selected={isSelected}
                        >
                            <h3 className="font-bold text-white/90">
                                {scenario.name}
                            </h3>

                            {scenario.description && (
                                <p className="mt-1 text-sm text-white/60">
                                    {scenario.description}
                                    {/* TODO: durée scénario */}
                                    {/* TODO: nombre de période */}
                                </p>
                            )}


                            {scenario.userId == null && (
                                <span className="inline-block mt-2 rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white/70">
                                    Prédéfini
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div >
    );
}