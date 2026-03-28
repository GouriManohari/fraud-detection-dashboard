import { chartsConfig } from "@/configs";

const transactionVolumeChart = {
  type: "bar",
  height: 220,
  series: [
    {
      name: "Transactions",
      data: [1200, 950, 1100, 1350, 1500, 870, 1050],
    },
  ],
  options: {
    ...chartsConfig,
    colors: ["#3b82f6"],
    plotOptions: {
      bar: {
        columnWidth: "16%",
        borderRadius: 5,
      },
    },
    xaxis: {
      ...chartsConfig.xaxis,
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      title: {
        text: "Day of Week",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
    },
    yaxis: {
      ...chartsConfig.yaxis,
      title: {
        text: "Transaction Count",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
      fontSize: "12px",
    },
  },
};

const fraudTrendsChart = {
  type: "line",
  height: 220,
  series: [
    {
      name: "Fraud Cases",
      data: [28, 35, 42, 38, 55, 47, 62, 58, 71],
    },
    {
      name: "Resolved",
      data: [20, 28, 35, 30, 42, 40, 50, 48, 60],
    },
  ],
  options: {
    ...chartsConfig,
    colors: ["#ef4444", "#22c55e"],
    stroke: {
      lineCap: "round",
      width: 3,
    },
    markers: {
      size: 4,
    },
    xaxis: {
      ...chartsConfig.xaxis,
      categories: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      title: {
        text: "Month",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
    },
    yaxis: {
      ...chartsConfig.yaxis,
      title: {
        text: "Fraud Count",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
      fontSize: "12px",
    },
  },
};

const detectionAccuracyChart = {
  type: "line",
  height: 220,
  series: [
    {
      name: "Accuracy %",
      data: [88, 90, 91, 89, 93, 94, 95, 96, 97],
    },
  ],
  options: {
    ...chartsConfig,
    colors: ["#4f46e5"],
    stroke: {
      lineCap: "round",
      width: 3,
    },
    markers: {
      size: 4,
    },
    xaxis: {
      ...chartsConfig.xaxis,
      categories: ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      title: {
        text: "Month",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
    },
    yaxis: {
      ...chartsConfig.yaxis,
      title: {
        text: "Accuracy (%)",
        style: { fontSize: "11px", color: "#90a4ae", fontWeight: 400 },
      },
      min: 80,
      max: 100,
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "right",
      fontSize: "12px",
    },
  },
};

export const statisticsChartsData = [
  {
    color: "white",
    title: "Transaction Volume",
    description: "Daily transaction count across all channels",
    footer: "updated 1 hour ago",
    chart: transactionVolumeChart,
  },
  {
    color: "white",
    title: "Fraud Trends — Detected vs Resolved",
    description: "18% increase in detected fraud this quarter",
    footer: "updated 10 min ago",
    chart: fraudTrendsChart,
  },
  {
    color: "white",
    title: "Detection Accuracy",
    description: "ML model performance trending upward",
    footer: "just updated",
    chart: detectionAccuracyChart,
  },
];

export default statisticsChartsData;
