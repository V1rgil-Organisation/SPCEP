import {useState, type ReactNode} from 'react';
import type {Coordinates, DashboardOption, ServerLoad} from './dashboard.types';
import './Dashboard.css';

type DropdownProps = {
    id: string;
    title: string;
    summary?: string;
    isOpen: boolean;
    onToggle: (id: string) => void;
    children: (close: () => void) => ReactNode;
};

function FilterDropdown({id, title, summary, isOpen, onToggle, children}: DropdownProps) {
    const close = () => {
        if (isOpen) onToggle(id);
    };

    return (
        <details open={isOpen} className="dashboard-filter">
            <summary
                className="dashboard-filter-summary"
                onClick={(event) => {
                    event.preventDefault();
                    onToggle(id);
                }}
            >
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
    id: string;
    title: string;
    options: DashboardOption[];
    selected: DashboardOption | null;
    onSelect: (option: DashboardOption) => void;
    isOpen: boolean;
    onToggle: (id: string) => void;
};

function OptionFilter({id, title, options, selected, onSelect, isOpen, onToggle}: OptionFilterProps) {
    return (
        <FilterDropdown id={id} title={title} summary={selected?.name} isOpen={isOpen} onToggle={onToggle}>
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
    disabled?: boolean;
};

function NumberRow({label, value, onChange, min, max, disabled}: NumberRowProps) {
    return (
        <li className="dashboard-filter-option flex items-center gap-5">
            <label className="flex-1">{label}</label>
            <input
                type="number"
                className="dashboard-row-input flex-1"
                min={min}
                max={max}
                disabled={disabled}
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
    coordinates: Coordinates;
    onFilterChangeCloseServerLoad: (load: ServerLoad) => void;
    onFilterChangeCloseCoordinates: (coordinates: Coordinates) => void;
    preferencesLoaded: boolean;
    preferenceError: string | null;
};

export default function DashboardFilters({
    installations,
    scenarios,
    serverLoad,
    coordinates,
    onFilterChangeCloseServerLoad,
    onFilterChangeCloseCoordinates,
    preferencesLoaded,
    preferenceError,
}: DashboardFiltersProps) {
    const [openFilter, setOpenFilter] = useState<string | null>(null);
    const [serverLoadDraft, setServerLoadDraft] = useState(serverLoad);
    const [coordinatesDraft, setCoordinatesDraft] = useState(coordinates);
    const [previousPreferences, setPreviousPreferences] = useState({serverLoad, coordinates});
    if (previousPreferences.serverLoad !== serverLoad || previousPreferences.coordinates !== coordinates) {
        setPreviousPreferences({serverLoad, coordinates});
        setServerLoadDraft(serverLoad);
        setCoordinatesDraft(coordinates);
    }

    const closeFilter = (id: string) => {
        if (id === 'serverLoad' && preferencesLoaded) {
            onFilterChangeCloseServerLoad(serverLoadDraft);
        }
        if (id === 'coordinates' && preferencesLoaded) {
            onFilterChangeCloseCoordinates(coordinatesDraft);
        }
        setOpenFilter((current) => current === id ? null : current);
    };

    const toggleFilter = (id: string) => {
        if (openFilter === id) {
            closeFilter(id);
            return;
        }

        if (openFilter) closeFilter(openFilter);
        setOpenFilter(id);
    };

    return (
        <div className="dashboard-filters">
            {preferenceError && <p className="dashboard-error">{preferenceError}</p>}
            <OptionFilter id="installation" title="Installation" {...installations} onSelect={installations.select} isOpen={openFilter === 'installation'} onToggle={toggleFilter}/>
            <OptionFilter id="scenario" title="Scénarios" {...scenarios} onSelect={scenarios.select} isOpen={openFilter === 'scenario'} onToggle={toggleFilter}/>

            <FilterDropdown
                id="coordinates"
                title="Coordonnées"
                summary={`${coordinatesDraft.longitude}, ${coordinatesDraft.latitude}`}
                isOpen={openFilter === 'coordinates'}
                onToggle={toggleFilter}
            >
                {() => (
                    <>
                        <NumberRow
                            label="Longitude"
                            value={coordinatesDraft.longitude}
                            min={-180}
                            max={180}
                            disabled={!preferencesLoaded}
                            onChange={(longitude) => setCoordinatesDraft({...coordinatesDraft, longitude})}
                        />
                        <NumberRow
                            label="Latitude"
                            value={coordinatesDraft.latitude}
                            min={-90}
                            max={90}
                            disabled={!preferencesLoaded}
                            onChange={(latitude) => setCoordinatesDraft({...coordinatesDraft, latitude})}
                        />
                    </>
                )}
            </FilterDropdown>

            <FilterDropdown
                id="serverLoad"
                title="Charge sur le serveur"
                summary={`${serverLoadDraft.connectionCost} W / ${serverLoadDraft.idle} W`}
                isOpen={openFilter === 'serverLoad'}
                onToggle={toggleFilter}
            >
                {() => (
                    <>
                        <NumberRow
                            label="Coût d'une connexion (W)"
                            value={serverLoadDraft.connectionCost}
                            min={0}
                            disabled={!preferencesLoaded}
                            onChange={(connectionCost) => setServerLoadDraft({...serverLoadDraft, connectionCost})}
                        />
                        <NumberRow
                            label="Consommation au repos (W)"
                            value={serverLoadDraft.idle}
                            min={0}
                            disabled={!preferencesLoaded}
                            onChange={(idle) => setServerLoadDraft({...serverLoadDraft, idle})}
                        />
                    </>
                )}
            </FilterDropdown>
        </div>
    );
}