"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import AnimatedSection from "./AnimatedSection";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

ChartJS.defaults.color = "#9CA3AF";
ChartJS.defaults.font.family = "Inter, sans-serif";
ChartJS.defaults.font.size = 11;

const days = Array.from({ length: 26 }, (_, i) => String(i + 1));

const lineOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: "rgba(46,51,69,0.4)" }, ticks: { font: { size: 10 } } },
    y: { grid: { color: "rgba(46,51,69,0.4)" }, ticks: { font: { size: 10 } } },
  },
  elements: {
    line: { tension: 0.35, borderWidth: 2 },
    point: { radius: 2, hoverRadius: 5 },
  },
} as const;

export function InstagramChartsSection() {
  return (
    <AnimatedSection id="sec-evolucao">
      <div className="section-title">
        <div className="section-icon">📈</div>
        Evolução — Instagram (Abril 2026)
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title">Visualizações diárias</div>
          <div className="chart-container">
            <Line
              data={{
                labels: days,
                datasets: [{
                  data: [0, 0, 0, 2, 0, 0, 295, 573, 656, 272, 1033, 183, 186, 21, 20, 3, 80, 9, 20, 0, 0, 0, 0, 0, 0, 0],
                  borderColor: "#1E6FD9",
                  backgroundColor: "rgba(30,111,217,0.08)",
                  fill: true,
                }],
              }}
              options={lineOpts}
            />
          </div>
        </div>

        <div className="card">
          <div className="card-title">Alcance diário</div>
          <div className="chart-container">
            <Line
              data={{
                labels: days,
                datasets: [{
                  data: [0, 0, 0, 1, 0, 0, 22, 101, 720, 285, 892, 271, 51, 10, 1, 10, 3, 10, 0, 0, 0, 0, 0, 0, 0, 0],
                  borderColor: "#06B6D4",
                  backgroundColor: "rgba(6,182,212,0.08)",
                  fill: true,
                }],
              }}
              options={lineOpts}
            />
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-title">Visitas ao perfil</div>
          <div className="chart-container">
            <Line
              data={{
                labels: days,
                datasets: [{
                  data: [2, 1, 0, 2, 1, 0, 0, 8, 11, 4, 21, 19, 28, 13, 22, 28, 12, 11, 1, 2, 5, 2, 1, 0, 0, 0],
                  borderColor: "#8B5CF6",
                  backgroundColor: "rgba(139,92,246,0.08)",
                  fill: true,
                }],
              }}
              options={lineOpts}
            />
          </div>
        </div>

        <div className="card">
          <div className="card-title">Novos seguidores</div>
          <div className="chart-container">
            <Bar
              data={{
                labels: ["8","9","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25"],
                datasets: [{
                  data: [1, 3, 7, 5, 5, 1, 3, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
                  backgroundColor: "rgba(34,197,94,0.6)",
                  borderColor: "#22C55E",
                  borderWidth: 1,
                  borderRadius: 4,
                }],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                  x: { grid: { display: false }, ticks: { font: { size: 10 } } },
                  y: { grid: { color: "rgba(46,51,69,0.4)" }, ticks: { font: { size: 10 } } },
                },
              }}
            />
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export function AdsChartsSection() {
  const campaignLabels = ["Criativo Infinito", "Criativo ABO", "Pub. Envolvimento", "Pub. Aberto"];

  return (
    <div className="grid-2" style={{ marginTop: 16 }}>
      <div className="card">
        <div className="card-title">Distribuição de Gasto por Campanha</div>
        <div className="chart-container">
          <Doughnut
            data={{
              labels: ["Criativo Infinito", "Criativo ABO", "Público Envolvimento", "Público Aberto"],
              datasets: [{
                data: [34.59, 12.35, 16.11, 0.85],
                backgroundColor: ["#1E6FD9", "#3B82F6", "#8B5CF6", "#06B6D4"],
                borderColor: "#1A1D27",
                borderWidth: 3,
                hoverOffset: 8,
              } as never],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              cutout: "65%",
              plugins: {
                legend: { position: "bottom", labels: { font: { size: 10 }, padding: 12 } },
              },
            }}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-title">CTR por Campanha (%)</div>
        <div className="chart-container">
          <Bar
            data={{
              labels: campaignLabels,
              datasets: [{
                data: [3.13, 2.08, 0.43, 11.76],
                backgroundColor: ["#1E6FD9", "#3B82F6", "#EF4444", "#22C55E"],
                borderRadius: 6,
              }],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: "y" as const,
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { color: "rgba(46,51,69,0.4)" }, ticks: { callback: (v) => v + "%" } },
                y: { grid: { display: false }, ticks: { font: { size: 10 } } },
              },
            }}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-title">CPC por Campanha (R$)</div>
        <div className="chart-container">
          <Bar
            data={{
              labels: campaignLabels,
              datasets: [{
                data: [1.15, 1.12, 5.37, 0.43],
                backgroundColor: ["#3B82F6", "#3B82F6", "#EF4444", "#22C55E"],
                borderRadius: 6,
              }],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: "y" as const,
              plugins: { legend: { display: false } },
              scales: {
                x: { grid: { color: "rgba(46,51,69,0.4)" }, ticks: { callback: (v) => "R$" + v } },
                y: { grid: { display: false }, ticks: { font: { size: 10 } } },
              },
            }}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-title">Impressões vs Cliques</div>
        <div className="chart-container">
          <Bar
            data={{
              labels: campaignLabels,
              datasets: [
                {
                  label: "Impressões",
                  data: [960, 529, 699, 17],
                  backgroundColor: "rgba(30,111,217,0.6)",
                  borderRadius: 4,
                },
                {
                  label: "Cliques",
                  data: [30, 11, 3, 2],
                  backgroundColor: "rgba(245,166,35,0.8)",
                  borderRadius: 4,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: "bottom", labels: { font: { size: 10 } } } },
              scales: {
                x: { grid: { display: false }, ticks: { font: { size: 9 } } },
                y: { grid: { color: "rgba(46,51,69,0.4)" } },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
