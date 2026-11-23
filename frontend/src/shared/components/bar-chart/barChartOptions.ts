const SERIES = [
    {name: 'Production solaire', key: 'solar', unit: 'W'},
    {name: 'Consommation serveur', key: 'server', unit: 'W', area: true},
    {name: 'Batterie', key: 'battery', unit: '%', dashed: true},
] as const;

const hiddenAxis = {
    axisLine: {show: false},
    axisTick: {show: false},
};

export type ChartPoint = {
    date: string;
    solar: number;
    server: number;
    battery: number;
    label?: string;
    day?: number;
    month?: number;
    weather?: string;
};

export function getChartOptions(data: ChartPoint[], view: 'year' | 'month' | 'day', monthName: string) {
    return {
        animation: false,

        grid: {
            left: 70,
            right: 70,
            top: 50,
            bottom: 60,
        },

        tooltip: {
            trigger: 'axis',
            formatter: (params: Array<{ axisValue: string; marker: string; seriesName: string; value: number }>) =>
                `<b>${params[0].axisValue}</b><br><br>` +
                params.map((p, i) => `${p.marker} ${p.seriesName}: <b>${p.value.toFixed(2)} ${SERIES[i].unit}</b>`).join('<br>'),
        },

        legend: {bottom: 0},

        xAxis: {
            type: 'category',
            boundaryGap: false,

            data: data.map((item) =>
                view === 'month' ? `${item.day} ${monthName}` : item.label ?? item.date
            ),

            ...hiddenAxis,
            axisLabel: {hideOverlap: true},
        },

        yAxis: [
            {
                type: 'value',
                ...hiddenAxis,
                axisLabel: {formatter: '{value} W'},
                splitLine: {
                    lineStyle: {opacity: 0.15},
                },
            },
            {
                type: 'value',
                min: 0,
                max: 100,
                interval: 25,
                ...hiddenAxis,
                axisLabel: {formatter: '{value} %'},
                splitLine: {show: false},
            },
        ],

        series: SERIES.map((s) => {
            const entry = s as { name: string; key: string; unit: string; area?: boolean; dashed?: boolean };

            return {
                name: entry.name,
                type: 'line',
                data: data.map((item) => item[entry.key as keyof ChartPoint] as number),
                yAxisIndex: entry.unit === '%' ? 1 : 0,
                smooth: true,
                showSymbol: false,
                lineStyle: {
                    width: 4,
                    type: entry.dashed ? 'dashed' : 'solid',
                },
                areaStyle: entry.area ? {opacity: 0.12} : undefined,
            };
        }),
    };
}
