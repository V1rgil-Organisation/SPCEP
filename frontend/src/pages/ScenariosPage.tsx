import ScenariosList from "../features/scenarios/components/ScenarioList";
import type { Period } from "../features/scenarios/types/scenario.types";
import ScenarioForm from "../features/scenarios/components/ScenarioForm";
import useScenarios from "../features/scenarios/hooks/useScenarios";
import { usePeriods } from "../features/scenarios/hooks/usePeriods";


function ScenariosPage() {


  const {
    scenarios,
    selectedScenario,
    isLoading,
    isSaving,
    message,
    selectScenario,
    updateField,
    saveScenario,
  } = useScenarios();


  const {
    periods: periods,
    isLoading: isPeriodsLoading,
    isSaving: isPeriodsSaving,
    updatePeriod,
    movePeriod,
    savePeriods,
  } = usePeriods(
      selectedScenario?.id ?? null,
      selectedScenario?.dateStart ?? null
  );


  return (
      <>
        <h1>Scenarios</h1>


        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-1/5 mt-6">
            <ScenariosList
                scenarios={scenarios}
                selectedScenario={selectedScenario}
                onSelectScenario={(scenario) => selectScenario(scenario.id)} />
          </div>


          {selectedScenario && (
              <div className="w-4/5 mt-6">
                <ScenarioForm
                    scenario={selectedScenario}
                    periods={periods?.filter(p => p.scenarioId === selectedScenario?.id)}
                    isLoading={isLoading}
                    isSaving={isSaving}
                    message={message}
                    onFieldChange={updateField}
                    onPeriodChange={updatePeriod}
                    onMovePeriod={movePeriod}
                    onSave={async () => {
                      await saveScenario();
                      await savePeriods();
                    }}
                />
              </div>
          )}
        </div>
      </>
  );
}


export default ScenariosPage