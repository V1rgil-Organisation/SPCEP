export interface Scenario {
    id: number;
    name: string;
    description: string | null;
    dateStart: string;
    userId: number | null;
}

export interface Period {
    id: number;
    scenarioId: number;
    dateEnd: string;
    temperature: number;
    nbConnections: number;
}

export type PeriodFormData = Period & {
    weeks: number;
    days: number;
    hours: number;
};
