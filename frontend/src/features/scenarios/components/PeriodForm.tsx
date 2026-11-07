import type { Period } from "../types/scenario.types.ts";
import './ScenarioForm.css';

interface PeriodFormProps {
    scenarioDateStart: string,
    periods: Period[] | null;
}

export default function PeriodForm({ scenarioDateStart, periods }: PeriodFormProps) {
    return (
        <>
            {periods && periods.length > 0 ? (
                periods.map((period, index) => {
                    const startDate = index === 0 ? new Date(scenarioDateStart) : new Date(periods[index - 1].dateEnd);
                    const endDate = new Date(period.dateEnd);

                    const durationInHours = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);
                    const weeks = Math.floor(durationInHours / (24 * 7));
                    const days = Math.floor((durationInHours % (24 * 7)) / 24);
                    const hours = Math.floor(durationInHours % 24);

                    return (
                        <section className="scenario-form-section">
                            <div className="scenario-form-fields">
                                Période {index + 1}
                            </div>
                            <div key={period.id} className="scenario-form-fields">
                                <div className="scenario-field w-1/3">
                                    <label htmlFor={`weeks-${period.id}`} className="scenario-field-label">
                                        Semaines
                                    </label>

                                    <input
                                        id={`weeks-${period.id}`}
                                        type="number"
                                        value={weeks}
                                        className="scenario-field-input"
                                        readOnly
                                    />
                                </div>

                                <div className="scenario-field w-1/3">
                                    <label htmlFor={`days-${period.id}`} className="scenario-field-label">
                                        Jours
                                    </label>

                                    <input
                                        id={`days-${period.id}`}
                                        type="number"
                                        value={days}
                                        className="scenario-field-input"
                                        readOnly
                                    />
                                </div>

                                <div className="scenario-field w-1/3">
                                    <label htmlFor={`hours-${period.id}`} className="scenario-field-label">
                                        Heures
                                    </label>

                                    <input
                                        id={`hours-${period.id}`}
                                        type="number"
                                        value={hours}
                                        className="scenario-field-input"
                                        readOnly
                                    />
                                </div>

                                <div className="scenario-field w-1/2">
                                    <label htmlFor={`temperature-${period.id}`} className="scenario-field-label">
                                        Température
                                    </label>

                                    <input
                                        id={`temperature-${period.id}`}
                                        name={`temperature-${period.id}`}
                                        type="number"
                                        value={period.temperature}
                                        className="scenario-field-input"
                                        readOnly
                                    />
                                </div>
                            </div>
                        </section>
                    );
                })
            ) : (
                <p className="text-gray-500 italic">
                    Aucune période pour ce scénario.
                </p>
            )}
        </>
    );
}
