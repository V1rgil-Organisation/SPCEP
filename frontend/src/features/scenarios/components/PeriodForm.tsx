import { useState, useEffect, useRef } from "react";
import Button from "@/shared/components/button/Button.tsx";
import { useWeathers } from "../hooks/useWeathers.ts";
import type { PeriodFormData, NewPeriod } from "../types/scenario.types.ts";
import './ScenarioForm.css';

interface PeriodFormProps {
    userId: number | null,
    periods: PeriodFormData[] | null;
    onPeriodChange: (periodId: number, field: keyof PeriodFormData, value: number) => void;
    onWeatherChange: (periodId: number, weatherId: number, weatherWeight: number) => void;
    onMovePeriod: (periodId: number, direction: 'up' | 'down') => void;
    isAddingPeriod?: boolean;
    onAddPeriod?: (period: NewPeriod) => void;
    onCancelAdd?: () => void;
}

export default function PeriodForm({ userId, periods, onPeriodChange, onWeatherChange, onMovePeriod, isAddingPeriod, onAddPeriod, onCancelAdd }: PeriodFormProps) {
    const { weathers, loading, error } = useWeathers();
    const newPeriodRef = useRef<HTMLElement | null>(null);

    const displayedPeriods = [...(periods ?? [])];
    const [newPeriod, setNewPeriod] = useState<NewPeriod>({
        weeks: 0,
        days: 0,
        hours: 0,
        temperature: 0,
        nbConnections: 0,
        weatherApplications: [],
    });

    if (isAddingPeriod) {
        displayedPeriods.push({
            ...newPeriod,
            id: -1,
            scenarioId: -1,
            dateEnd: '',
        });
    }

    useEffect(() => {
        if (isAddingPeriod && newPeriodRef.current) {
            newPeriodRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
            });
        }
    }, [isAddingPeriod]);


    return (
        <>
            {loading && <p className="mt-6 text-white/70">Chargement des météos</p>}
            {error && <p role="alert" className="mt-6 text-red-300">{error}</p>}

            {periods && periods.length > 0 ? (
                displayedPeriods.map((period, index) => {
                    const isNew = period.id === -1;
                    const totalWeatherWeight = period.weatherApplications.reduce(
                        (total, application) => total + application.weatherWeight, 0);

                    return (
                        <section
                            key={period.id}
                            ref={isNew ? newPeriodRef : null}
                            className={`scenario-form-section ${isNew ? 'scenario-form-section-new' : ''}`}
                        >
                            <div className="scenario-form-fields flex items-center justify-between">
                                <div className="flex gap-4">
                                    <span>Période {index + 1} : </span>

                                    {period.weatherApplications.map((application) => {
                                        const percentage = totalWeatherWeight > 0
                                            ? (application.weatherWeight / totalWeatherWeight) * 100
                                            : 0;

                                        return (
                                            <span key={application.weather.id} className="text-[var(--text-2)] font-bold">
                                                {application.weather.name} : {percentage.toFixed(1)} %
                                            </span>
                                        );
                                    })}
                                </div>

                                {userId != null && !isNew && (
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
                            <div className="grid grid-cols-7 gap-4 mb-6">
                                <div className="scenario-field col-span-1">
                                    <label htmlFor={`weeks-${period.id}`} className="scenario-field-label">
                                        Semaines
                                    </label>

                                    <input
                                        id={`weeks-${period.id}`}
                                        type="number"
                                        min={0}
                                        value={period.weeks}
                                        onChange={(event) => {
                                            const value = Number(event.target.value);
                                            if (isNew) {
                                                setNewPeriod(current => ({ ...current, weeks: value }));
                                            } else {
                                                onPeriodChange(period.id, "weeks", value);
                                            }
                                        }}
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
                                        min={0}
                                        value={period.days}
                                        onChange={(event) => {
                                            const value = Number(event.target.value);
                                            if (isNew) {
                                                setNewPeriod(current => ({ ...current, days: value }));
                                            } else {
                                                onPeriodChange(period.id, "days", value);
                                            }
                                        }}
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
                                        min={0}
                                        value={period.hours}
                                        onChange={(event) => {
                                            const value = Number(event.target.value);
                                            if (isNew) {
                                                setNewPeriod(current => ({ ...current, hours: value }));
                                            } else {
                                                onPeriodChange(period.id, "hours", value);
                                            }
                                        }}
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
                                        onChange={(event) => {
                                            const value = Number(event.target.value);
                                            if (isNew) {
                                                setNewPeriod(current => ({ ...current, temperature: value }));
                                            } else {
                                                onPeriodChange(period.id, "temperature", value);
                                            }
                                        }}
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
                                        onChange={(event) => {
                                            const value = Number(event.target.value);
                                            if (isNew) {
                                                setNewPeriod(current => ({ ...current, nbConnections: value }));
                                            } else {
                                                onPeriodChange(period.id, "nbConnections", value);
                                            }
                                        }}
                                        className="scenario-field-input"
                                        readOnly={userId == null}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-5 gap-4">
                                {weathers.map((weather, index) => (
                                    <div className="scenario-field col-span-1">
                                        <label htmlFor={`weather-${weather.name}-${period.id}`} className="scenario-field-label">
                                            {weather.name}
                                        </label>

                                        <input
                                            id={`weather-${weather.name}-${period.id}`}
                                            name={`weather-${weather.name}-${period.id}`}
                                            type="number"
                                            min={0}
                                            value={
                                                period.weatherApplications.find(
                                                    (application) => application.weather.id === weather.id
                                                )?.weatherWeight ?? 0
                                            }
                                            onChange={(event) => {
                                                const weatherWeight = Number(event.target.value);

                                                if (isNew) {
                                                    setNewPeriod(current => {
                                                        const weatherApplications = current.weatherApplications.filter(
                                                            application => application.weather.id !== weather.id
                                                        );

                                                        if (weatherWeight > 0) {
                                                            weatherApplications.push({weather, weatherWeight});
                                                        }

                                                        return {
                                                            ...current,
                                                            weatherApplications
                                                        };
                                                    });
                                                } else {
                                                    onWeatherChange(period.id, weather.id, Number(event.target.value))
                                                }
                                            }}
                                            className="scenario-field-input"
                                            readOnly={userId == null}
                                        />
                                    </div>
                                ))}
                            </div>

                            {isNew && (
                                <div className="flex justify-end gap-3 mt-4">
                                    <Button onClick={() => {
                                        setNewPeriod({
                                            weeks: 0,
                                            days: 0,
                                            hours: 0,
                                            temperature: 0,
                                            nbConnections: 0,
                                            weatherApplications: [],
                                        });

                                        onCancelAdd?.();
                                    }}>
                                        Annuler
                                    </Button>


                                    <button
                                        type="button"
                                        onClick={() => onAddPeriod?.(newPeriod)}
                                        className="scenario-form-submit"
                                    >
                                        Ajouter
                                    </button>
                                </div>
                            )}
                        </section>
                    )
                })
            ) : (
                <p className="text-gray-500 italic">
                    Aucune période pour ce scénario.
                </p>
            )}
        </>
    );
}
