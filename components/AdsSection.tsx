"use client";

import { useRef, useEffect, useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { AdsChartsSection } from "./ChartsSection";

function useCounterOnVisible(target: number, sectionRef: React.RefObject<HTMLDivElement | null>) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && !started) setStarted(true); },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [sectionRef, started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const start = performance.now();
    function update(now: number) {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.floor((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }, [started, target]);

  return value;
}

const campaigns = [
  { rank: "rank-1", name: "[LEADS] Teste de Criativo Infinito", status: "inativa", gasto: "34,59", impressoes: "960", alcance: "890", cliques: "30", ctr: "3,13%", cpc: "1,15", cpm: "36,03" },
  { rank: "rank-2", name: "[LEADS] Teste de Criativo Infinito ABO", status: "inativa", gasto: "12,35", impressoes: "529", alcance: "513", cliques: "11", ctr: "2,08%", cpc: "1,12", cpm: "23,35" },
  { rank: "rank-3", name: "[LEADS-A1] Público Envolvimento", status: "inativa", gasto: "16,11", impressoes: "699", alcance: "699", cliques: "3", ctr: "0,43%", cpc: "5,37", cpm: "23,05" },
  { rank: "rank-n", name: "[LEADS-A2] Público Aberto", status: "inativa", gasto: "0,85", impressoes: "17", alcance: "17", cliques: "2", ctr: "11,76%", cpc: "0,43", cpm: "50,00" },
];

export function AdsKPISection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const invest = useCounterOnVisible(64, sectionRef);
  const impressoes = useCounterOnVisible(2205, sectionRef);
  const cliques = useCounterOnVisible(46, sectionRef);
  const leads = useCounterOnVisible(1, sectionRef);

  return (
    <div ref={sectionRef}>
      <AnimatedSection id="sec-ads-kpis">
        <div className="section-title">
          <div className="section-icon">💰</div>
          KPIs — Meta Ads (28 mar — 26 abr)
        </div>
        <div className="kpi-row">
          <div className="kpi">
            <div className="kpi-label">Investimento Total</div>
            <div className="kpi-value">R$ {invest.toLocaleString("pt-BR")}</div>
            <div className="kpi-sub">4 campanhas ativas</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Impressões Totais</div>
            <div className="kpi-value">{impressoes.toLocaleString("pt-BR")}</div>
            <div className="kpi-sub">Soma de todas as campanhas</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Cliques no Link</div>
            <div className="kpi-value">{cliques}</div>
            <div className="kpi-sub">CPC médio: R$ 1,39</div>
          </div>
          <div className="kpi">
            <div className="kpi-label">Leads (Conversões)</div>
            <div className="kpi-value">{leads}</div>
            <div className="kpi-change down">⚠ CPL: R$ 0,85</div>
            <div className="kpi-sub">Apenas campanha A2 converteu</div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

export function CampaignSection() {
  return (
    <AnimatedSection id="sec-campanhas">
      <div className="section-title">
        <div className="section-icon">🎯</div>
        Performance por Campanha — Meta Ads
      </div>
      <div className="card table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Campanha</th>
              <th>Status</th>
              <th>Gasto (R$)</th>
              <th>Impressões</th>
              <th>Alcance</th>
              <th>Cliques</th>
              <th>CTR</th>
              <th>CPC (R$)</th>
              <th>CPM (R$)</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr key={i}>
                <td><span className={`rank-num ${c.rank}`}>{i + 1}</span></td>
                <td className="campaign-name">{c.name}</td>
                <td><span className="campaign-status status-inactive">{c.status}</span></td>
                <td>{c.gasto}</td>
                <td>{c.impressoes}</td>
                <td>{c.alcance}</td>
                <td>{c.cliques}</td>
                <td>{c.ctr}</td>
                <td>{c.cpc}</td>
                <td>{c.cpm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <AdsChartsSection />
    </AnimatedSection>
  );
}
