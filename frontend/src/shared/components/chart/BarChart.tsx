import {useEffect, useRef, useState} from "react";
import * as echarts from "echarts";
import {getChartOptions} from "./chartOptions";
import DayWeather from "./DayWeather";
import {API_ENDPOINTS} from "../../../config/env";
import {apiFetch} from '../../../shared/api/apiClient';
import type {DashboardChartPoint} from '../../../types/dashboard.types';
import type { Scenario, PeriodFormData } from "../../../types/scenario.types";
import type { Period, View } from "./chartUtils";
import { getPeriodConfig, formatDate, getZoomPeriod, formatFullDate, viewLabels } from "./chartUtils";

export default function BarChart({current, onChange, nbDays} : {current:DashboardChartPoint, onChange:DashboardChartPoint, nbDays: number;}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);

  const [scenarioPeriod, setScenarioPeriod] = useState<Period | null>(null);
  const [period, setPeriod] = useState<Period | null>(null);
  const [view, setView] = useState<View>("global");

  const [data, setData] = useState<DashboardChartPoint[]>([]);
  const [selected, setSelected] = useState(0);

  const [nbDot, setNbDot] = useState(12);
  const [refreshKey, setRefreshKey] = useState(0);
  const isRealTime = current.idScenario === -1;

  const monthName = period ? new Date(period.dateStart).toLocaleString("fr-FR", {month: "long"}) : "";

  const [history, setHistory] = useState<{
    period: Period;
    view: View;
    nbDot: number;
  }[]>([]);

  const isZoomed = !isRealTime && history.length > 0;

  const viewLabel = isRealTime ? "Temps réel" : viewLabels[view];

  const applyPeriod = (period: Period, forcedView?: View) => {
    const config = getPeriodConfig(period);
    const nextView = forcedView ?? config.view;

    const days = (
        +new Date(period.dateEnd) - +new Date(period.dateStart)
    ) / (24 * 60 * 60 * 1000);

    setPeriod(period);
    setView(nextView);
    setSelected(0);

    setNbDot(
        nextView === "day" ? 24 :
        nextView === "month" && Math.ceil(days) < 30 ? Math.max(2, Math.ceil(days)*24) :
        nextView === "month" ? Math.max(2, Math.ceil(days)*12) :
        nextView === "global" ? Math.max(2, Math.ceil(days)+1) :
        config.nbDot
    );
  };

  // Récupérer les dates début et fin du scénario
  useEffect(() => {
    setHistory([]);
    if (isRealTime || current.idScenario <= 0) return;

    let cancelled = false;

    setScenarioPeriod(null);
    setPeriod(null);
    setData([]);

    const loadPeriod = async () => {
        const url = `${API_ENDPOINTS.SCENARIOS}/${current.idScenario}`;

        const [scenario, periods] = await Promise.all([
            apiFetch<Scenario>(url, {method: "GET"}),
            apiFetch<PeriodFormData[]>(`${url}/periods`, {method: "GET"})
        ]);

        if (cancelled) return;

        const dateStart = scenario.dateStart;
        const dateEnd = periods?.at(-1)?.dateEnd;

        if (!dateStart || !dateEnd) {
            console.error("Dates du scénario indisponibles");
            return;
        }

        const dates = {
            idScenario: current.idScenario,
            dateStart,
            dateEnd
        };

        setScenarioPeriod(dates);
        applyPeriod(dates);
    };

    loadPeriod().catch(console.error);

    return () => { cancelled = true; };

  }, [current.idScenario, isRealTime]);

  /* Debut temps réel */
  useEffect(() => {
    if (!isRealTime) return;

    const today = new Date();

    setData(Array.from({length: nbDays}, (_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        return {...current,
            date: date.toISOString(),
            label: date.toLocaleDateString("fr-FR", {day: "numeric", month: "short"}),
            month: date.getMonth(),
            day: date.getDate(),
            hour: date.getHours(),
            solar: Math.random() * 400,
            server: Math.random() * 200,
            battery: Math.random() * 100,
            weather: "Soleil",
        };
    }));

    setSelected(0);

  }, [isRealTime, nbDays, current.idInstallation, refreshKey]);
  /* Fin temps réel */

  // Charger les données
  useEffect(() => {
    if (isRealTime || !period) return;
    if (current.idInstallation <= 0) return;
    if (period.idScenario !== current.idScenario) return;

    let cancelled = false;

    const loadApiDataGraph = async () => {
        const response: any = await apiFetch(API_ENDPOINTS.APIMETEO, {
            method: "POST",
            body: {
                dateStart: period.dateStart,
                dateEnd: period.dateEnd,
                nbDot,
                idInstallation: current.idInstallation,
                idScenario: current.idScenario,
                serverBaseConsumption: current.serverBaseConsumption,
                consumptionPerPerson: current.consumptionPerPerson,
            },
        });

        if (cancelled) return;

        const result = response.dates.map((date: string, index: number) => {
          const d = new Date(date);
          return {
              ...current,
              date,
              solar: response.panelsPower[index],
              server: response.serverConsumption[index],
              serverWanted: response.serverConsumptionWanted[index],
              battery: response.batteryPower[index] ?? 0,
              weather: response.events[index],
              label: formatDate(date, view),
              month: d.getMonth(),
              day: d.getDate(),
              hour: d.getHours(),
          };
        });

        setData(result);
        setSelected(0);

        if (result[0]) onChange(result[0]);
    };

    loadApiDataGraph().catch(console.error);

    return () => {
        cancelled = true;
    };

  }, [
      period,
      view,
      current.idInstallation,
      current.idScenario,
      current.serverBaseConsumption,
      current.consumptionPerPerson,
      refreshKey,
      isRealTime
  ]);

  // Sélection progress bar
  const select = (index: number) => {
    if (!data[index]) return;

    setSelected(index);
    onChange(data[index]);
  };

  const [theme, setTheme] = useState(localStorage.getItem("spcep-theme"));
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(document.documentElement.dataset.theme ?? "light"));
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});
    return () => observer.disconnect();
  }, []);

  // Graphique
  useEffect(() => {
    if (!data.length || !ref.current) return;

    const chart = chartRef.current ??= echarts.init(ref.current);

    chart.setOption(getChartOptions(data, view === "global" ? "year" : view, monthName, theme));

    // Idx le plus proche du clic
    const getIndex = e => {
      if(!chart.containPixel({gridIndex: 0}, [e.offsetX, e.offsetY])) return null;

      let closest = 0;
      let min = Infinity;

      data.forEach((_, i) => {
        const x = chart.convertToPixel({xAxisIndex: 0}, i);
        const distance = Math.abs(e.offsetX - x);

        if(distance < min) {
          min = distance;
          closest = i;
        }
      });

      return closest;
    };

    // Année -> mois -> jour
    const click = e => {
      if (isRealTime || view === "day" || !scenarioPeriod || !period) return;

      const index = getIndex(e);
      if (index === null || !data[index]?.date) return;

      const zoomPeriod = getZoomPeriod(
          data[index].date,
          view,
          scenarioPeriod
      );

      const nextView = view === "global" ? "month" : "day";

      setHistory(previous => [
          ...previous,
          {period, view, nbDot}
      ]);

      applyPeriod(zoomPeriod, nextView);
    };

    const resize = () => chart.resize();

    chart.getZr().on("click", click);
    window.addEventListener("resize", resize);

    return () => {
      chart.getZr().off("click", click);
      window.removeEventListener("resize", resize);
    };
  }, [data, view, monthName, scenarioPeriod, isRealTime, period, nbDot, theme]);

  // Trait vertical (sur le graph en fonction de la progress bar)
  useEffect(() => {
    if(!chartRef.current || !data.length) return;
    const isLight = theme === "light";

    chartRef.current.setOption({
      series: [{
        markLine: {
          silent: true,
          symbol: "none",
          label: {show: false},
          lineStyle: {
            width: 2,
            color: isLight ? "#000000" : "#ffffff"
          },
          data: [{xAxis: selected}]
        }
      }]
    });
  }, [selected, data, theme]);

  const item = data[selected];
  const title = item?.date ? formatFullDate(item.date, isRealTime ? "month" : view) : "Chargement...";

  const back = () => {
    const previous = history.at(-1);

    if (!previous) return;

    setPeriod(previous.period);
    setView(previous.view);
    setNbDot(previous.nbDot);
    setSelected(0);

    setHistory(history.slice(0, -1));
  };

  return (
    <div className="w-full">
      <span className="text-xs font-medium mb-10">{viewLabel}</span>
      <div className="mb-3 flex items-center justify-between">
        {/* Gauche (date sélectionnée) */}
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold capitalize whitespace-nowrap">{title}</h2>
          {isZoomed && <button type="button" className="dashboard-row-input cursor-pointer" onClick={back}>Retour</button>}
        </div>

        {/* Droite (nombre de points) */}
        <div className="flex items-center gap-2">
          <label htmlFor="refresh-point" className="text-xs text-gray-500 whitespace-nowrap">Points :</label>
          <input id="refresh-point" className="dashboard-row-input" type="number" min={2} value={nbDot} onChange={(e) => setNbDot(Number(e.target.value))} />
          <button className="dashboard-row-input cursor-pointer" onClick={() => setRefreshKey(key => key + 1)}>Actualiser</button>
        </div>
      </div>

      <div className="mt-4 ml-18 pr-18">
        <DayWeather data={data} selected={selected} />
      </div>

      <div ref={ref} className="h-[500px] w-full"/>

      {data.length > 0 && <div className="ml-14 pr-14">
        <input type="range" min={0} max={data.length - 1} value={Math.min(selected, data.length - 1)} onChange={e => select(Number(e.target.value))} className="w-full cursor-pointer accent-white" />
        <div className="flex justify-between text-xs text-gray-500">
            <span>{formatDate(data[0].date, isRealTime ? "month" : view)}</span>
            <span>{formatDate(data[data.length - 1].date, isRealTime ? "month" : view)}</span>
        </div>
      </div>}

    </div>
  );
}
