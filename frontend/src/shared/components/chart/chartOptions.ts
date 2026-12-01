const SERIES = [
  {name: "Production solaire", key: "solar", unit: "W"},
  {name: "Consommation serveur réel", key: "server", unit: "W", area: true},
  {name: "Batterie", key: "battery", unit: "%", area: true},
  {name: "Consommation serveur voulue", key: "serverWanted", unit: "W", dashed: true}
];

const hiddenAxis = {
  axisLine: {show: false},
  axisTick: {show: false}
};

export function getChartOptions(data, view, monthName, theme) {
  const textColor = theme === "dark" ? "#FFFFFF" : "#374151";

  return {
    animation: false,

    grid: {
      left: 70,
      right: 70,
      top: 50,
      bottom: 60
    },

    tooltip: {
      trigger: "axis",
      formatter: params =>
        `<b>${params[0].axisValue}</b><br><br>` +
        params.map((p, i) =>
          `${p.marker} ${p.seriesName}: <b>${p.value} ${SERIES[i].unit}</b>`
        ).join("<br>")
    },

    legend: {bottom: 0},

    xAxis: {
      type: "category",
      boundaryGap: false,

      data: data.map(item =>
        view=="month"
          ? `${item.day} ${monthName}`
          : item.label
      ),

      ...hiddenAxis,
      axisLabel: {hideOverlap: true, color: textColor}
    },

    yAxis: [
      {
        type: "value",
        ...hiddenAxis,
        axisLabel: {formatter: "{value} W", color: textColor},
        splitLine: {
          lineStyle: {opacity: 0.15}
        }
      },
      {
        type: "value",
        min: 0,
        max: 100,
        interval: 25,
        ...hiddenAxis,
        axisLabel: {formatter: "{value} %"},
        splitLine: {show: false}
      }
    ],

    series: SERIES.map(s => ({
      name: s.name,
      type: "line",

      data: data.map(item => item[s.key]),
      yAxisIndex: s.unit=="%" ? 1 : 0,

      smooth: true,
      showSymbol: false,

      lineStyle: {
        width: 4,
        type: s.dashed ? "dashed" : "solid"
      },

      areaStyle: s.area
        ? {opacity: 0.12}
        : undefined
    }))
  };
}