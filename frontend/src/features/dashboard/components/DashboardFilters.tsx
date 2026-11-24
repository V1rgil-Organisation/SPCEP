import type { DashboardFilter, DashboardOption, ServerLoad } from '../types/dashboard.types';

type DashboardFiltersProps = {
    filters: DashboardFilter[];
    onSelect: (filterTitle: string, option: DashboardOption) => void;
    serverLoad: ServerLoad;
    updateServerLoad: (range: ServerLoad) => void;
    onChangeIdInstallation: (idInstallation: number) => void;
    onChangeIdScenario: (idScenario: number) => void;
};

function getOptionKey(option: DashboardOption) {
    return typeof option === 'string' ? option : option.id;
}

function getOptionLabel(option: DashboardOption) {
    return typeof option === 'string' ? option : option.name;
}

export default function DashboardFilters({filters, onSelect, serverLoad, updateServerLoad, onChangeIdInstallation, onChangeIdScenario}: DashboardFiltersProps) {
    return (
        <div className="dashboard-filters">
            {filters.map((filter) => (
                <details key={filter.title} className="dashboard-filter">
                    <summary className="dashboard-filter-summary">
                        <span>
                            {filter.title}
                            {filter.title === 'Charge sur le serveur' ? (
                                <span className="dashboard-filter-selected-label">
                                    : {serverLoad.connectionCost} W / {serverLoad.idle} W
                                </span>
                            ) : (
                                filter.selected && (
                                    <span className="dashboard-filter-selected-label">
                                        : {getOptionLabel(filter.selected)}
                                    </span>
                                )
                            )}
                        </span>
                        <span className="dashboard-filter-chevron">▼</span>
                    </summary>
                    <ul className="dashboard-filter-options">
                        {filter.options.map((option) => (
                            <li
                                key={getOptionKey(option)}
                                className={`dashboard-filter-option ${filter.selected === option ? 'dashboard-filter-option-selected' : ''}`}
                                onClick={(event) => {
                                    onSelect(filter.title, option);
                                    if(filter.title=="Installation") onChangeIdInstallation(option.id);
                                    if(filter.title=="Scenarios") onChangeIdScenario(option.id);
                                    event.currentTarget.closest('details')?.removeAttribute('open');
                                }}
                            >
                                {getOptionLabel(option)}
                            </li>
                        ))}
                    </ul>
                </details>
            ))}
        </div>
    );
}
