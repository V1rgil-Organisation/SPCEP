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
}