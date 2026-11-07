declare module 'echarts' {
    export interface ECharts {
        setOption(option: unknown): void;

        resize(): void;

        containPixel(grid: unknown, coords: [number, number]): boolean;

        convertToPixel(coord: unknown, index: number): number;

        getZr(): {
            on(eventName: string, handler: (event: MouseEvent) => void): void;
            off(eventName: string, handler: (event: MouseEvent) => void): void;
        };
    }

    export function init(target: HTMLElement | null): ECharts;
}

