import {useEffect, useRef, useState} from "react";
import * as echarts from "echarts";
import {getChartOptions} from "../../config/chartOptions";
import DayWeather from "./DayWeather";

const API = "http://localhost:8000";
const YEAR = 2026;

export default function BarChart({onChange}) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  const [view, setView] = useState("year");
  const [month, setMonth] = useState(0);
  const [day, setDay] = useState(1);
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(0);

  const monthName = new Date(YEAR, month).toLocaleString("fr-FR", {month: "long"});

  // Charge les données
  useEffect(() => {
    fetch(`${API}/api/data?view=${view}&month=${month}&day=${day}`)
      .then(r => r.json())
      .then(result => {
        setData(result);
        setSelected(0);
        if(result[0]) onChange(result[0]);
      });
  }, [view, month, day]);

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

  // Trait vertical
  useEffect(() => {
    if(!chartRef.current || !data.length) return;

    chartRef.current.setOption({
      series: [{
        markLine: {
          silent: true,
          symbol: "none",
          label: {show: false},
          lineStyle: {width: 2, color: "#ffffff"},
          data: [{xAxis: selected}]
        }
      }]
    });
  }, [selected, data]);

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
        <h2 className="text-lg font-semibold capitalize">{title}</h2>
        {view!="year" &&<button onClick={back} className="rounded border px-3 py-1">Retour</button>}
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