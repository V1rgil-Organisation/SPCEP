import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import * as echarts from 'echarts';
import {type ChartPoint, getChartOptions} from './barChartOptions';
import DayWeather from '../../../features/weather/components/DayWeather';

const YEAR = 2026;

type ChartResponseItem = {
    date?: string;
    solar?: number;
    server?: number;
    battery?: number;
    label?: string;
    day?: number;
    month?: number;
    weather?: string;
};

type BarChartProps = {
    onChange?: (point: ChartPoint) => void;
    data?: ChartResponseItem[];
};

function normalizePoint(item: ChartResponseItem, index: number): ChartPoint {
    const date = item.date ?? `point-${index}`;
    const parsedDate = new Date(date);

    return {
        date,
        solar: Number(item.solar ?? 0),
        server: Number(item.server ?? 0),
        battery: Number(item.battery ?? 0),
        label: item.label ?? parsedDate.toLocaleDateString('fr-FR', {day: '2-digit', month: 'short'}),
        day: item.day ?? parsedDate.getDate(),
        month: item.month ?? parsedDate.getMonth(),
        weather: item.weather ?? 'Nuage',
    };
}

export default function BarChart({onChange, data: externalData = []}: BarChartProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const chartRef = useRef<echarts.ECharts | null>(null);

    const [selected, setSelected] = useState(0);

    const normalizedData = useMemo(() => externalData.map(normalizePoint), [externalData]);

    const sourceData = normalizedData;

    const selectedIndex = sourceData.length ? Math.min(selected, sourceData.length - 1) : 0;

    useEffect(() => {
        if (sourceData[0] && onChange) {
            onChange(sourceData[selectedIndex] ?? sourceData[0]);
        }
    }, [sourceData, selectedIndex, onChange]);

    const select = useCallback((index: number) => {
        setSelected(index);
        if (sourceData[index] && onChange) onChange(sourceData[index]);
    }, [sourceData, onChange]);

    useEffect(() => {
        if (!sourceData.length) return;

        const chart = chartRef.current ??= echarts.init(ref.current);
        chart.setOption(getChartOptions(sourceData, 'year', ''));

        const getIndex = (event: MouseEvent) => {
            if (!chart.containPixel({gridIndex: 0}, [event.offsetX, event.offsetY])) return null;

            let closest = 0;
            let min = Number.POSITIVE_INFINITY;

            sourceData.forEach((_, i) => {
                const x = chart.convertToPixel({xAxisIndex: 0}, i);
                const distance = Math.abs(event.offsetX - x);

                if (distance < min) {
                    min = distance;
                    closest = i;
                }
            });

            return closest;
        };

        const click = (event: MouseEvent) => {
            const index = getIndex(event);
            if (index == null) return;
            select(index);
        };

        const resize = () => chart.resize();

        chart.getZr().on('click', click);
        window.addEventListener('resize', resize);

        return () => {
            chart.getZr().off('click', click);
            window.removeEventListener('resize', resize);
        };
    }, [sourceData, select]);

    useEffect(() => {
        if (!chartRef.current || !sourceData.length) return;

        chartRef.current.setOption({
            series: [{
                markLine: {
                    silent: true,
                    symbol: 'none',
                    label: {show: false},
                    lineStyle: {width: 2, color: '#ffffff'},
                    data: [{xAxis: selectedIndex}],
                },
            }],
        });
    }, [selectedIndex, sourceData]);

    const item = sourceData[selectedIndex] ?? sourceData[0];

    return (
        <div className="w-full">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold capitalize">{item?.label ?? `${YEAR}`}</h2>
            </div>

            <div className="mt-4 ml-18 pr-18">
                <DayWeather data={sourceData as Array<{ weather?: string }>} selected={selectedIndex}/>
            </div>

            <div ref={ref} className="h-[500px] w-full"/>

            {sourceData.length > 0 && (
                <div className="ml-14 pr-14">
                    <input
                        type="range"
                        min="0"
                        max={sourceData.length - 1}
                        value={selectedIndex}
                        onChange={(event) => select(Number(event.target.value))}
                        className="w-full cursor-pointer accent-white"
                    />
                </div>
            )}
        </div>
    );
}
