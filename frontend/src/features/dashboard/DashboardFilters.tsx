import {useRef, type ReactNode} from 'react';
import type {Coordinates, DashboardOption, ServerLoad} from './dashboard.types';
import './Dashboard.css';

type DropdownProps = {
    title: string;
    summary?: string;
    children: (close: () => void) => ReactNode;
};

function FilterDropdown({title, summary, children}: DropdownProps) {
    const detailsRef = useRef<HTMLDetailsElement>(null);
    const close = () => {
        if (detailsRef.current) detailsRef.current.open = false;
    };

    return (
        <details ref={detailsRef} className="dashboard-filter">
            <summary className="dashboard-filter-summary">
                <span>
                    {title}
                    {summary && <span className="dashboard-filter-selected-label">: {summary}</span>}
                </span>
                <span className="dashboard-filter-chevron">▼</span>
            </summary>
            <ul className="dashboard-filter-options">{children(close)}</ul>
        </details>
    );
}

type OptionFilterProps = {
    title: string;
    options: DashboardOption[];
    selected: DashboardOption | null;
    onSelect: (option: DashboardOption) => void;
};

function OptionFilter({title, options, selected, onSelect}: OptionFilterProps) {
    return (
        <FilterDropdown title={title} summary={selected?.name}>
            {(close) =>
                options.length === 0 ? (
                    <li className="dashboard-filter-option">Aucune option disponible</li>
                ) : (
                    options.map((option) => (
                        <li key={option.id}>
                            <button
                                type="button"
                                className={`dashboard-filter-option w-full text-left ${option.id === selected?.id ? 'dashboard-filter-option-selected' : ''}`}
                                onClick={() => {
                                    onSelect(option);
                                    close();
                                }}
                            >
                                {option.name}
                            </button>
                        </li>
                    ))
                )
            }
        </FilterDropdown>
    );
}

type NumberRowProps = {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
};

function NumberRow({label, value, onChange, min, max}: NumberRowProps) {
    return (
        <li className="dashboard-filter-option flex items-center gap-5">
            <label className="flex-1">{label}</label>
            <input
                type="number"
                className="dashboard-row-input flex-1"
                min={min}
                max={max}
                step="any"
                value={value}
                onChange={(event) => onChange(Number(event.target.value))}
            />
        </li>
    );
}

type DashboardFiltersProps = {
    installations: {options: DashboardOption[]; selected: DashboardOption | null; select: (o: DashboardOption) => void};
    scenarios: {options: DashboardOption[]; selected: DashboardOption | null; select: (o: DashboardOption) => void};
    serverLoad: ServerLoad;
    onServerLoadChange: (load: ServerLoad) => void;
    coordinates: Coordinates;
    onCoordinatesChange: (coordinates: Coordinates) => void;
};

export default function DashboardFilters({
    installations,
    scenarios,
    serverLoad,
    onServerLoadChange,
    coordinates,
    onCoordinatesChange,
}: DashboardFiltersProps) {
    return (
        <div className="dashboard-filters">
            <OptionFilter title="Installation" {...installations} onSelect={installations.select}/>
            <OptionFilter title="Scénarios" {...scenarios} onSelect={scenarios.select}/>

            <FilterDropdown
                title="Coordonnées"
                summary={`${coordinates.longitude}, ${coordinates.latitude}`}
            >
                {() => (
                    <>
                        <NumberRow
                            label="Longitude"
                            value={coordinates.longitude}
                            min={-180}
                            max={180}
                            onChange={(longitude) => onCoordinatesChange({...coordinates, longitude})}
                        />
                        <NumberRow
                            label="Latitude"
                            value={coordinates.latitude}
                            min={-90}
                            max={90}
                            onChange={(latitude) => onCoordinatesChange({...coordinates, latitude})}
                        />
                    </>
                )}
            </FilterDropdown>

            <FilterDropdown title="Charge sur le serveur" summary={`${serverLoad.connectionCost} W / ${serverLoad.idle} W`}>
                {() => (
                    <>
                        <NumberRow
                            label="Coût d'une connexion (W)"
                            value={serverLoad.connectionCost}
                            onChange={(connectionCost) => onServerLoadChange({...serverLoad, connectionCost})}
                        />
                        <NumberRow
                            label="Consommation au repos (W)"
                            value={serverLoad.idle}
                            onChange={(idle) => onServerLoadChange({...serverLoad, idle})}
                        />
                    </>
                )}
            </FilterDropdown>
        </div>
    );
}