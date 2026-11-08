type WeatherPoint = {
    weather?: string;
};

type WeatherGroup = {
    weather?: string;
    count: number;
};

type DayWeatherProps = {
    data?: WeatherPoint[];
    selected?: number;
};

const COLORS: Record<string, string> = {
    Nuit: '#172033',
    Soleil: '#E9A23B',
    Nuage: '#64748B',
    Pluie: '#2563EB',
};

const ICONS: Record<string, string> = {
    Nuit: '🌙',
    Soleil: '☀️',
    Nuage: '☁️',
    Pluie: '🌧️',
};

export default function DayWeather({
                                       data = [],
                                       selected = 0,
                                   }: DayWeatherProps) {
    const position =
        data.length > 1 ? (selected / (data.length - 1)) * 100 : 0;

    const groups = data.reduce<WeatherGroup[]>((result, item) => {
        const last = result[result.length - 1];

        if (last?.weather === item.weather) {
            last.count++;
        } else {
            result.push({weather: item.weather, count: 1});
        }

        return result;
    }, []);

    return (
        <div className="relative">
            <div className="flex h-14 overflow-hidden rounded-xl">
                {groups.map((group, index) => (
                    <div
                        key={index}
                        title={group.weather}
                        style={{
                            width: `${(group.count / data.length) * 100}%`,
                            backgroundColor: COLORS[group.weather ?? ''] ?? '#64748B',
                        }}
                        className="flex items-center justify-center"
                    >
            <span className="text-xl">
              {ICONS[group.weather ?? ''] ?? '☁️'}
            </span>
                    </div>
                ))}
            </div>

            {data.length > 0 && (
                <div
                    className="pointer-events-none absolute top-[-6px] z-10 h-[70px] border-l-2 border-dashed border-white"
                    style={{left: `${position}%`}}
                />
            )}
        </div>
    );
}