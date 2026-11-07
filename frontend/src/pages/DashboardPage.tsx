import {useEffect, useMemo, useState} from 'react';
import {apiFetch} from '../api/apiClient';
import {API_ENDPOINTS} from '../config/api';
import {ListStatsGrid} from '../shared/components/ListStatsGrid';
import BarChart from '../shared/components/BarChart';

interface WeatherChartPoint {
    date: string;
    solar: number;
    server: number;
    battery: number;
    label?: string;
    day?: number;
    month?: number;
}

interface MenuItem {
    title: string;
    list: Array<string | { id: number; name: string }>;
    selected: string | { id: number; name: string } | null;
}

const defaultChartPoint: WeatherChartPoint = {
    date: '',
    solar: 0,
    server: 0,
    battery: 0,
};

function DashboardPage() {
    const [menus, setMenus] = useState<MenuItem[]>([
        {title: 'Scenarios', list: ['Option A', 'Option B', 'Option C'], selected: null},
        {title: 'Charge sur le serveur', list: ['Faible', 'Moyenne', 'Forte'], selected: null},
        {title: 'Installation', list: [], selected: null},
    ]);

    const [graphData, setGraphData] = useState<WeatherChartPoint[]>([]);
    const [current, setCurrent] = useState<WeatherChartPoint>(defaultChartPoint);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadInstallations = async () => {
            try {
                const installations = await apiFetch<{ id: number; name: string }[]>(API_ENDPOINTS.INSTALLATIONS);
                setMenus((previous) => previous.map((menu) =>
                    menu.title === 'Installation' ? {...menu, list: installations} : menu
                ));
            } catch {
                setMenus((previous) => previous.map((menu) =>
                    menu.title === 'Installation' ? {...menu, list: []} : menu
                ));
            }
        };

        const loadScenarios = async () => {
            try {
                const scenarios = await apiFetch<{ id: number; name: string }[]>(API_ENDPOINTS.SCENARIOS);
                setMenus((previous) => previous.map((menu) =>
                    menu.title === 'Scenarios' ? {...menu, list: scenarios} : menu
                ));
            } catch {
                setMenus((previous) => previous.map((menu) =>
                    menu.title === 'Scenarios' ? {...menu, list: []} : menu
                ));
            }
        };

        void loadInstallations();
        void loadScenarios();
    }, []);

    useEffect(() => {
        const loadWeatherPreview = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await apiFetch<{
                    dates: string[];
                    tiltedIrradiances: number[];
                    panelPower: number[];
                    batteryPower: number[];
                }>(API_ENDPOINTS.APIMETEO, {
                    method: 'POST',
                    body: {
                        dateStart: '2025-01-01T00:00',
                        dateEnd: '2025-01-31T23:00',
                        idInstallation: 1,
                        nbDot: 10,
                    },
                });

                const points = response.dates.map((date, index) => ({
                    date,
                    solar: Number(response.panelPower[index] ?? 0),
                    server: Math.max(0, Number(response.tiltedIrradiances[index] ?? 0) / 10),
                    battery: Number(response.batteryPower[index] ?? 0),
                    label: new Date(date).toLocaleDateString('fr-FR', {day: '2-digit', month: 'short'}),
                    day: new Date(date).getDate(),
                    month: new Date(date).getMonth(),
                }));

                setGraphData(points);
                setCurrent(points[0] ?? defaultChartPoint);
            } catch (loadError) {
                console.error(loadError);
                setError('Impossible de charger les prévisions météo.');
            } finally {
                setLoading(false);
            }
        };

        void loadWeatherPreview();
    }, []);

    const energyDirection: 'up' | 'down' | 'equal' = current.solar === current.server
        ? 'equal'
        : current.solar > current.server
            ? 'up'
            : 'down';

    const stats = useMemo(() => [
        {title: 'Production solaire', value: current.solar.toFixed(2), unit: 'W'},
        {title: 'Consommation serveur', value: current.server.toFixed(2), unit: 'W'},
        {title: 'Batterie', value: current.battery.toFixed(2), unit: '%', progress: true},
        {
            title: 'Bilan énergétique',
            value: (current.solar - current.server).toFixed(2),
            unit: 'W',
            direction: energyDirection,
        },
        {title: 'Temps restant', value: '14h 30', unit: ''},
    ], [current, energyDirection]);

    const selectItem = (menuIndex: number, item: string | { id: number; name: string }) => {
        const newMenus = [...menus];
        newMenus[menuIndex].selected = item;
        setMenus(newMenus);
    };

    return (
        <>
            <h1 className="mb-4">Tableau de bord</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 mb-4">
                {menus.map((menu, menuIndex) => (
                    <details key={menu.title} className="relative group">
                        <summary
                            className="cursor-pointer bg-white/5 p-4 rounded-xl list-none flex items-center justify-between">
                            {menu.title}
                            <span className="group-open:rotate-180">▼</span>
                        </summary>
                        <ul className="cursor-pointer lg:absolute p-3 w-full bg-white rounded-xl z-10">
                            {menu.list.map((item) => (
                                <li
                                    key={typeof item === 'string' ? item : item.id}
                                    className={`text-black p-2 hover:underline ${menu.selected === item ? 'font-bold bg-black/20 rounded-xl' : ''}`}
                                    onClick={() => selectItem(menuIndex, item)}
                                >
                                    {typeof item === 'string' ? item : item.name}
                                </li>
                            ))}
                        </ul>
                    </details>
                ))}
            </div>

            {error && <p role="alert" className="mb-4 text-red-300">{error}</p>}

            <ListStatsGrid stats={stats}/>

            <div className="mt-4 bg-white/5 rounded-xl p-4">
                {loading ? (
                    <p className="text-white/70">Chargement du graphique…</p>
                ) : (
                    <BarChart
                        data={graphData}
                        onChange={(point) => setCurrent(point as WeatherChartPoint)}
                    />
                )}
            </div>
        </>
    );
}

export default DashboardPage;
