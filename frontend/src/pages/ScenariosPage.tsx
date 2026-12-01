import { useState } from 'react';
import { ScenarioForm, ScenarioList, useScenarios } from "../features/scenarios";
import { usePeriods } from "../features/scenarios/hooks/usePeriods.ts";
import { FeedbackMessageType } from '@/shared/components/feedback-message'

function ScenariosPage() {

  const {
    scenarios,
    selectedScenario,
    isLoading,
    isSaving,
    message,
    selectScenario,
    updateField,
    addScenario,
    deleteScenario,
    saveScenario,
  } = useScenarios();

  const {
    periods,
    isLoading: isPeriodsLoading,
    isSaving: isPeriodsSaving,
    message: messagePeriod,
    updateWeatherApplication,
    updatePeriod,
    movePeriod,
    addPeriod,
    savePeriods,
  } = usePeriods(
    selectedScenario?.id ?? null,
    selectedScenario?.dateStart ?? null,
  );

  const [isAddingScenario, setIsAddingScenario] = useState(false);

  return (
    <>
      <h1>Scenarios</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-1/5 mt-6">
          <ScenarioList
            scenarios={scenarios}
            selectedScenario={selectedScenario}
            onSelectScenario={(scenario) => selectScenario(scenario.id)} />
        </div>

        <div className="w-4/5 mt-6">
          {isLoading && <p>Chargement des scénarios…</p>}

          {!isLoading && !selectedScenario && (
            <p>Aucun scénario sélectionné.</p>
          )}

          {selectedScenario && (
            <ScenarioForm
              scenario={selectedScenario}
              isCreating={isAddingScenario}
              onStartCreating={() => setIsAddingScenario(true)}
              onCancelCreating={() => setIsAddingScenario(false)}
              periods={periods}
              isLoading={isLoading || isPeriodsLoading}
              isSaving={isSaving || isPeriodsSaving}
              message={
                messagePeriod?.type === FeedbackMessageType.ERROR
                  ? messagePeriod
                  : message
              }
              onFieldChange={updateField}
              onPeriodChange={updatePeriod}
              onWeatherChange={updateWeatherApplication}
              onMovePeriod={movePeriod}
              onDeleteScenario={deleteScenario}
              onAddScenario={async (scenario) => {
                try {
                  await addScenario(scenario);
                  setIsAddingScenario(false);
                } catch { }
              }}
              onAddPeriod={addPeriod}
              onSave={async () => {
                await saveScenario();
                await savePeriods();
              }} />
          )}
        </div>
      </div>
    </>
  );
}

export default ScenariosPage
