import { useState } from "react";
import ScenariosList from "../features/scenarios/components/ScenarioList";
import type { Scenario } from "../features/scenarios/types/scenario.types";
import ScenarioForm from "../features/scenarios/components/ScenarioForm";
import useScenarios from "../features/scenarios/hooks/useScenarios";

function ScenariosPage() {
  // const scenarios: Scenario[] = [
  //   {
  //     id: 1,
  //     name: "Journée ensoleillée",
  //     description: "Ciel dégagé de l'aube au soir",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: null
  //   },
  //   {
  //     id: 2,
  //     name: "Journée nuageuse",
  //     description: null,
  //     date_start: new Date("2024-06-02 00:00:00"),
  //     userId: null
  //   },
  //   {
  //     id: 3,
  //     name: "Plusieurs jours sans soleil",
  //     description: "Trois jours de ciel bouché",
  //     date_start: new Date("2024-06-03 00:00:00"),
  //     userId: null
  //   },
  //   {
  //     id: 4,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  //   {
  //     id: 5,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  //   {
  //     id: 6,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  //   {
  //     id: 7,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  //   {
  //     id: 8,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  //   {
  //     id: 9,
  //     name: "Test week-end",
  //     description: "Mon scénario de test.",
  //     date_start: new Date("2024-06-01 00:00:00"),
  //     userId: 1
  //   },
  // ];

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
