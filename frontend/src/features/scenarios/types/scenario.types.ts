export interface Scenario {
    id: number;
    name: string;
    description: string | null;
    dateStart: string;
    userId: number | null;
}

export type NewScenario = Omit<Scenario, 'id' | 'userId'>

export interface Period {
    id: number;
    scenarioId: number;
    dateEnd: string;
    temperature: number;
    nbConnections: number;
    weatherApplications: WeatherApplication[]
}

export type PeriodFormData = Period & {
    weeks: number;
    days: number;
    hours: number;
};

export type NewPeriod = Omit<PeriodFormData, 'id' | 'scenarioId' | 'dateEnd'>

export interface WeatherApplication {
    weather: Weather;
    weatherWeight: number;
}

export interface Weather {
    id: number,
    name: string,
    cloudCover: number,
    fcloud: number
}
