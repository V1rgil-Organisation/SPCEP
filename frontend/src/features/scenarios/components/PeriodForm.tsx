import type { PeriodFormData } from "../types/scenario.types.ts";
import './ScenarioForm.css';

interface PeriodFormProps {
    userId: number | null,
    periods: PeriodFormData[] | null;
    onPeriodChange: (periodId: number, field: keyof PeriodFormData, value: number) => void;
    onMovePeriod: (periodId: number, direction: 'up' | 'down') => void;
}

export default function PeriodForm({ userId, periods, onPeriodChange,onMovePeriod }: PeriodFormProps) {
    return (
        <>
            {periods && periods.length > 0 ? (
                periods.map((period, index) => (
                    <section key={period.id} className="scenario-form-section">
                        <div className="scenario-form-fields flex items-center justify-between">
                            <span>Période {index + 1}</span>

                            {userId != null && (
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => onMovePeriod(period.id, 'up')}
                                        disabled={index === 0}
                                        className="scenario-period-button"
                                        title="Déplacer vers le haut"
                                    >
                                        ↑
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => onMovePeriod(period.id, 'down')}
                                        disabled={index === periods.length - 1}
                                        className="scenario-period-button"
                                        title="Déplacer vers le bas"
                                    >
                                        ↓
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="grid grid-cols-7 gap-4">
                            <div className="scenario-field col-span-1">
                                <label htmlFor={`weeks-${period.id}`} className="scenario-field-label">
                                    Semaines
                                </label>

                                <input
                                    id={`weeks-${period.id}`}
                                    type="number"
                                    value={period.weeks}
                                    onChange={(event) => onPeriodChange(period.id, "weeks", Number(event.target.value))}
                                    className="scenario-field-input"
                                    readOnly={userId == null}
                                />
                            </div>

                            <div className="scenario-field col-span-1">
                                <label htmlFor={`days-${period.id}`} className="scenario-field-label">
                                    Jours
                                </label>

                                <input
                                    id={`days-${period.id}`}
                                    type="number"
                                    value={period.days}
                                    onChange={(event) => onPeriodChange(period.id, "days", Number(event.target.value))}
                                    className="scenario-field-input"
                                    readOnly={userId == null}
                                />
                            </div>

                            <div className="scenario-field col-span-1">
                                <label htmlFor={`hours-${period.id}`} className="scenario-field-label">
                                    Heures
                                </label>

                                <input
                                    id={`hours-${period.id}`}
                                    type="number"
                                    value={period.hours}
                                    onChange={(event) => onPeriodChange(period.id, "hours", Number(event.target.value))}
                                    className="scenario-field-input"
                                    readOnly={userId == null}
                                />
                            </div>

                            <div className="scenario-field col-span-2">
                                <label htmlFor={`temperature-${period.id}`} className="scenario-field-label">
                                    Température (en °C)
                                </label>

                                <input
                                    id={`temperature-${period.id}`}
                                    name={`temperature-${period.id}`}
                                    type="number"
                                    value={period.temperature}
                                    onChange={(event) => onPeriodChange(period.id, "temperature", Number(event.target.value))}
                                    className="scenario-field-input"
                                    readOnly={userId == null}
                                />
                            </div>

                            <div className="scenario-field col-span-2">
                                <label htmlFor={`nbconnections-${period.id}`} className="scenario-field-label">
                                    Nombre d'utilisateurs connectés
                                </label>

                                <input
                                    id={`nbconnections-${period.id}`}
                                    name={`nbconnections-${period.id}`}
                                    type="number"
                                    value={period.nbConnections}
                                    onChange={(event) => onPeriodChange(period.id, "nbConnections", Number(event.target.value))}
                                    className="scenario-field-input"
                                    readOnly={userId == null}
                                />
                            </div>
                        </div>
                    </section>
                )
                )
            ) : (
                <p className="text-gray-500 italic">
                    Aucune période pour ce scénario.
                </p>
            )}
        </>
    );
}
