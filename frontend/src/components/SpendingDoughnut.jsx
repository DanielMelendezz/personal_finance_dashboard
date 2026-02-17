import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const CATEGORY_COLORS = {
  Food:          "#6366f1",
  Transport:     "#22d3ee",
  Rent:          "#f59e0b",
  Entertainment: "#ec4899",
  Shopping:      "#10b981",
  Health:        "#f87171",
};

export default function SpendingDoughnut({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500">
        No data available
      </div>
    );
  }

  const labels = data.map((d) => d.category);
  const values = data.map((d) => d.total);
  const colors = labels.map((l) => CATEGORY_COLORS[l] || "#94a3b8");

  const chartData = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: colors,
        borderColor: colors.map(() => "#0f172a"),
        borderWidth: 3,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#cbd5e1",
          padding: 16,
          font: { size: 13 },
          usePointStyle: true,
          pointStyleWidth: 10,
        },
      },
      tooltip: {
        callbacks: {
          label: (ctx) =>
            `  $${ctx.parsed.toLocaleString("en-US", {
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
    cutout: "65%",
  };

  const totalSpend = values.reduce((a, b) => a + b, 0);

  return (
    <div className="relative" style={{ height: "320px" }}>
      <Doughnut data={chartData} options={options} />
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ paddingBottom: "60px" }}>
        <span className="text-xs text-gray-400 uppercase tracking-widest">Total</span>
        <span className="text-2xl font-bold text-white">
          ${totalSpend.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </span>
      </div>
    </div>
  );
}
