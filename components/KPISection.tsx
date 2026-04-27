"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedSection from "./AnimatedSection";

function useCounterOnVisible(target: number, sectionRef: React.RefObject<HTMLDivElement | null>) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) setStarted(true);
      },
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
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }, [started, target]);

  return value;
}

interface KPIProps {
  label: string;
  target?: number;
  staticValue?: string;
  prefix?: string;
  change?: string;
  changeType?: "up" | "down" | "warn";
  sub?: string;
  sectionRef: React.RefObject<HTMLDivElement | null>;
}

function KPICard({ label, target, staticValue, prefix = "", change, changeType = "up", sub, sectionRef }: KPIProps) {
  const count = useCounterOnVisible(target ?? 0, sectionRef);
  const displayed = staticValue ?? `${prefix}${count.toLocaleString("pt-BR")}`;

  return (
    <div className="kpi">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{displayed}</div>
      {change && <div className={`kpi-change ${changeType}`}>{change}</div>}
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}

export default function KPISection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={sectionRef}>
      <AnimatedSection id="sec-kpis">
        <div className="section-title">
          <div className="section-icon">📊</div>
          KPIs — Instagram Orgânico
        </div>

        <div className="kpi-row">
          <KPICard label="Visualizações" target={2500} change="↑ 876,4%" sub="100% via Instagram" sectionRef={sectionRef} />
          <KPICard label="Alcance" target={1900} change="↑ 8.600%" sub="Contas únicas atingidas" sectionRef={sectionRef} />
          <KPICard label="Interações" target={23} change="↑ 2.200%" sub="Curtidas, comentários, etc." sectionRef={sectionRef} />
          <KPICard label="Cliques no Link" target={25} change="↑ 100%" sub="Link na bio" sectionRef={sectionRef} />
        </div>

        <div className="kpi-row" style={{ marginTop: 16 }}>
          <KPICard label="Visitas ao Perfil" target={187} change="↑ 233,9%" sub="Pessoas que visitaram o perfil" sectionRef={sectionRef} />
          <KPICard label="Novos Seguidores" target={31} change="↑ 3,3%" sub="Crescimento líquido" sectionRef={sectionRef} />
          <KPICard
            label="Taxa de Engajamento"
            staticValue="0,92%"
            change="⚠ abaixo da média"
            changeType="warn"
            sub="Interações / Visualizações"
            sectionRef={sectionRef}
          />
          <KPICard
            label="Conv. Perfil → Link"
            staticValue="13,4%"
            change="↑ acima da média"
            sub="25 cliques / 187 visitas"
            sectionRef={sectionRef}
          />
        </div>
      </AnimatedSection>
    </div>
  );
}
