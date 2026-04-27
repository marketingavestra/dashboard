"use client";

import AnimatedSection from "./AnimatedSection";

const steps = [
  { label: "Visualizações", value: "2.500", width: "100%", gradient: "linear-gradient(90deg,#1E6FD9,#3B82F6)" },
  { label: "Alcance", value: "1.900", width: "76%", gradient: "linear-gradient(90deg,#3B82F6,#06B6D4)" },
  { label: "Visitas ao perfil", value: "187", width: "7.5%", minWidth: 80, gradient: "linear-gradient(90deg,#06B6D4,#8B5CF6)" },
  { label: "Cliques no link", value: "25", width: "3%", minWidth: 60, gradient: "linear-gradient(90deg,#8B5CF6,#EC4899)" },
  { label: "Seguidores novos", value: "31", width: "2.5%", minWidth: 55, gradient: "linear-gradient(90deg,#22C55E,#16A34A)" },
];

export default function FunnelSection() {
  return (
    <AnimatedSection id="sec-funil">
      <div className="section-title">
        <div className="section-icon">🔽</div>
        Funil de Conversão — Instagram
      </div>
      <div className="card">
        {steps.map((s) => (
          <div key={s.label} className="funnel-step">
            <div className="funnel-label">{s.label}</div>
            <div
              className="funnel-bar"
              style={{
                width: s.width,
                minWidth: s.minWidth,
                background: s.gradient,
              }}
            >
              {s.value}
            </div>
          </div>
        ))}
        <div className="funnel-summary">
          <strong style={{ color: "var(--gold)" }}>Taxa de conversão do funil:</strong>{" "}
          Visualização → Perfil:{" "}
          <span className="metric-inline">7,5%</span> ·{" "}
          Perfil → Link:{" "}
          <span className="metric-inline">13,4%</span> ·{" "}
          Visualização → Seguidor:{" "}
          <span className="metric-inline">1,24%</span>
        </div>
      </div>
    </AnimatedSection>
  );
}
