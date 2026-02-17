import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function MonthlyBarChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No data available
      </div>
    );
  }

  const labels = data.map((d) => d.month);
  const values = data.map((d) => d.total);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Total Spending",
        data: values,
        backgroundColor: labels.map((_, i) =>
          i === labels.length - 1 ? "#6366f1" : "#334155"
        ),
        borderColor: labels.map((_, i) =>
          i === labels.length - 1 ? "#818cf8" : "#475569"
        ),
        borderWidth: 1,
        borderRadius: 6,
        borderSkipped: false,
        hoverBackgroundColor: "#818cf8",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `  $${ctx.parsed.y.toLocaleString("en-US", {
              minimumFractionDigits: 2,
            })}`,
        },
        backgroundColor: "#1e293b",
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
        borderColor: "#334155",
        borderWidth: 1,
        padding: 12,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#94a3b8", font: { size: 13 } },
        border: { color: "#1e293b" },
      },
      y: {
        grid: { color: "#1e293b" },
        ticks: {
          color: "#94a3b8",
          font: { size: 12 },
          callback: (v) => `$${v.toLocaleString()}`,
        },
        border: { color: "transparent", dash: [4, 4] },
      },
    },
  };

  return (
    <div style={{ height: "300px" }}>
      <Bar data={chartData} options={options} />
    </div>
  );
}
