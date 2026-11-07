import ScenariosList from "../features/scenarios/components/ScenarioList";
import ScenarioForm from "../features/scenarios/components/ScenarioForm";
import useScenarios from "../features/scenarios/hooks/useScenarios";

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

  return (
    <>
      <h1>Scenarios</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-1/5 mt-6">
          <ScenariosList
            scenarios={scenarios}
            selectedScenario={selectedScenario}
            onSelectScenario={(scenario) => selectScenario(scenario.id)}/>
        </div>

        <div className="w-4/5 mt-6">
          <ScenarioForm
            scenario={selectedScenario}
            isLoading={isLoading}
            isSaving={isSaving}
            message={message}
            onFieldChange={updateField}
            onSave={saveScenario} />
        </div>
      </div>
    </>
  );
}

export default ScenariosPage
