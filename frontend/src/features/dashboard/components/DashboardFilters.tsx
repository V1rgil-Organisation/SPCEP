import type {DashboardFilter, DashboardOption} from '../types/dashboard.types';

type DashboardFiltersProps = {
    filters: DashboardFilter[];
    onSelect: (filterTitle: string, option: DashboardOption) => void;
};

function getOptionKey(option: DashboardOption) {
    return typeof option === 'string' ? option : option.id;
}

function getOptionLabel(option: DashboardOption) {
    return typeof option === 'string' ? option : option.name;
}

export default function DashboardFilters({filters, onSelect}: DashboardFiltersProps) {
    return (
        <div className="dashboard-filters">
            {filters.map((filter) => (
                <details key={filter.title} className="dashboard-filter">
                    <summary className="dashboard-filter-summary">
                        {filter.title}
                        <span className="dashboard-filter-chevron">▼</span>
                    </summary>
                    <ul className="dashboard-filter-options">
                        {filter.options.map((option) => (
                            <li
                                key={getOptionKey(option)}
                                className={`dashboard-filter-option ${filter.selected === option ? 'dashboard-filter-option-selected' : ''}`}
                                onClick={() => onSelect(filter.title, option)}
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
