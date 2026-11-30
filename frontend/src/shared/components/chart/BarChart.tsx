import {useEffect, useRef, useState} from "react";
import * as echarts from "echarts";
import {getChartOptions} from "./chartOptions";
import DayWeather from "./DayWeather";
import {API_ENDPOINTS} from "../../../config/env";
import {apiFetch} from '../../../shared/api/apiClient';
import type {DashboardChartPoint} from '../../../types/dashboard.types';

const YEAR = 2025;

export default function BarChart({current, onChange, nbDays} : {current:DashboardChartPoint, onChange:DashboardChartPoint, nbDays: number;}) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  const [view, setView] = useState("year");
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(1);
  const [data, setData] = useState<DashboardChartPoint[]>([]);
  const [selected, setSelected] = useState(0);

  const [nbDot, setNbDot] = useState(12);
  const [refreshKey, setRefreshKey] = useState(0);
  const isRealTime = current.idScenario === -1;

  const monthName = new Date(YEAR, month).toLocaleString("fr-FR", {month: "long"});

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

  // Charge les données
  useEffect(() => {
    if(isRealTime) return;

    const loadApiDataGraph = async () => {
      let dateStart = "";
      let dateEnd = "";

      if(view=="year") {
        dateStart = `${YEAR}-01-01T00:00`;
        dateEnd = `${YEAR}-12-31T23:00`;
      }

      if(view=="month") {
        const mm = String(month + 1).padStart(2, "0");
        const lastDay = new Date(YEAR, month + 1, 0).getDate();

        dateStart = `${YEAR}-${mm}-01T00:00`;
        dateEnd = `${YEAR}-${mm}-${lastDay}T23:00`;
      }

      if(view=="day") {
        const mm = String(month + 1).padStart(2, "0");
        const dd = String(day).padStart(2, "0");

        dateStart = `${YEAR}-${mm}-${dd}T00:00`;
        dateEnd = `${YEAR}-${mm}-${dd}T23:00`;
      }

      const response: any = await apiFetch(API_ENDPOINTS.APIMETEO, {
        method: 'POST',
        body: {dateStart, dateEnd, nbDot,
          idInstallation: current.idInstallation,
          idScenario: current.idScenario,
        },
      });

      const result = response.dates.map((date: string, index: number) => {
        const parsedDate = new Date(date);

        return {
          date,

          idInstallation: current.idInstallation,
          idScenario: current.idScenario,

          solar: response.panelPower[index],

          server: response.tiltedIrradiances[index],

          battery: response.batteryPower[index],

          label:
            view === "year"
              ? parsedDate.toLocaleString("fr-FR", { month: "short" })
              : view === "month"
                ? String(parsedDate.getDate())
                : `${String(parsedDate.getHours()).padStart(2, "0")}h`,

          month: parsedDate.getMonth(),

          day: parsedDate.getDate(),

          hour: parsedDate.getHours(),

          weather: ["Soleil", "Nuage", "Pluie", "Nuit"][Math.floor(Math.random() * 4)],
        };
      });

      setData(result);
      setSelected(0);
      if(result[0]) onChange(result[0]);
    };
    loadApiDataGraph();
  }, [view, month, day, current.idInstallation, current.idScenario, refreshKey]);

  useEffect(() => {
    if(view == "year") setNbDot(12);
    if(view == "month") setNbDot(new Date(YEAR, month + 1, 0).getDate());
    if(view == "day") setNbDot(24);
  }, [view, month]);

  // Sélection progress bar
  const select = index => {
    setSelected(index);
    if(data[index]) onChange(data[index]);
  };

  // Graphique
  useEffect(() => {
    if(!data.length) return;

    const chart = chartRef.current ??= echarts.init(ref.current);

    chart.setOption(getChartOptions(data, view, monthName));

    // Index le plus proche du clic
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

    // Année → mois → jour
    const click = e => {
      if(view=="day") return;

      const index = getIndex(e);
      if(index==null) return;

      const item = data[index];

      if(view=="year") {
        setMonth(item.month);
        setView("month");
      } else {
        setDay(item.day);
        setView("day");
      }
    };

    const resize = () => chart.resize();

    chart.getZr().on("click", click);
    window.addEventListener("resize", resize);

    return () => {
      chart.getZr().off("click", click);
      window.removeEventListener("resize", resize);
    };
  }, [data, view, monthName]);

  const [theme, setTheme] = useState(localStorage.getItem("spcep-theme"));
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(document.documentElement.dataset.theme ?? "light"));
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ["data-theme"]});
    return () => observer.disconnect();
  }, []);

  // Trait vertical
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

  const title =
    view=="year"
      ? `${item?.label ?? ""} ${YEAR}`
      : view=="month"
        ? `${item?.day ?? ""} ${monthName} ${YEAR}`
        : `${day} ${monthName} ${YEAR} - ${item?.label ?? ""}`;

  const back = () => setView(view=="day" ? "month" : "year");

  return (
    <div className="w-full">

      <div className="mb-3 flex items-center justify-between">
        {/* Gauche : date sélectionnée */}
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold capitalize">{title}</h2>
          {view !== "year" && <button onClick={back} className="rounded border px-3 py-1">Retour</button>}
        </div>

        {/* Droite : nombre de points */}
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

      {data.length > 0 &&<div className="ml-14 pr-14">
          <input type="range" min="0" max={data.length - 1} value={selected} onChange={e => select(+e.target.value)} className="w-full cursor-pointer accent-white"/>
      </div>}

    </div>
  );
}