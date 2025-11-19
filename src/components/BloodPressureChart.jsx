import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

function BloodPressureChart({ history }) {
  const chartRef = useRef(null);

  useEffect(() => {
    const labels = history.map((h) => `${h.month} ${h.year}`);
    const systolic = history.map((h) => h.blood_pressure.systolic.value);
    const diastolic = history.map((h) => h.blood_pressure.diastolic.value);

    const ctx = chartRef.current.getContext("2d");

    new Chart(ctx, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Systolic",
            data: systolic,
            borderColor: "#2563eb",
            backgroundColor: "rgba(37,99,235,0.2)",
            tension: 0.4,
          },
          {
            label: "Diastolic",
            data: diastolic,
            borderColor: "#f59e0b",
            backgroundColor: "rgba(245,158,11,0.2)",
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { position: "top" } },
        scales: {
          y: {
            beginAtZero: false,
            title: { display: true, text: "mmHg" },
          },
        },
      },
    });
  }, [history]);

  return (
    <div className="card p-4 shadow-sm">
      <h5>Blood Pressure (Yearly)</h5>
      <canvas ref={chartRef} height="100"></canvas>
    </div>
  );
}

export default BloodPressureChart;
