"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

interface Insight {
  badge: string;
  badgeClass: string;
  title: string;
  content: React.ReactNode;
}

const insights: Insight[] = [
  {
    badge: "positivo",
    badgeClass: "badge-positive",
    title: "Crescimento explosivo de visualizações e alcance",
    content: (
      <>
        Visualizações subiram <span className="metric-inline">876%</span> e alcance disparou{" "}
        <span className="metric-inline">8.600%</span> em relação ao período anterior. Esse salto indica que conteúdo
        começou a ser distribuído pelo algoritmo — provavelmente Reels ou carrosséis que entraram no Explorar. O pico
        entre <span className="highlight">11-16 de abril</span> concentrou a maior parte do tráfego. O perfil saiu da
        invisibilidade e o algoritmo está testando a distribuição.
      </>
    ),
  },
  {
    badge: "atenção",
    badgeClass: "badge-critical",
    title: "Taxa de engajamento de 0,92% está abaixo do benchmark",
    content: (
      <>
        Com <span className="metric-inline">2.500 visualizações</span> e apenas{" "}
        <span className="metric-inline">23 interações</span>, a taxa de engajamento fica em 0,92%. Benchmark para perfis
        jurídicos entre 3-10k seguidores é <span className="highlight">3-5%</span>. O conteúdo está sendo visto, mas não
        gera ação. Possíveis causas: CTAs fracos, conteúdo informativo demais sem provocar reação, ou público que chegou
        via Explore ainda não criou conexão com o perfil.
      </>
    ),
  },
  {
    badge: "positivo",
    badgeClass: "badge-positive",
    title: "Conversão perfil → link de 13,4% é excelente",
    content: (
      <>
        De <span className="metric-inline">187 visitas</span> ao perfil,{" "}
        <span className="metric-inline">25</span> clicaram no link da bio (13,4%). Média do mercado é 3-5%. Isso mostra
        que a bio e o CTA do perfil estão funcionando bem — quem chega até o perfil encontra motivo para clicar. A{" "}
        <span className="highlight">proposta de valor na bio</span> está clara. O desafio é trazer mais pessoas até o
        perfil, não melhorar a conversão deles.
      </>
    ),
  },
  {
    badge: "oportunidade",
    badgeClass: "badge-warning",
    title: "Campanhas de ads com baixo volume e sem escala",
    content: (
      <>
        Investimento total de <span className="metric-inline">R$63,90</span> em 4 campanhas durante ~30 dias é
        extremamente baixo. A campanha "Teste de Criativo Infinito" teve melhor performance geral com CTR de{" "}
        <span className="metric-inline">3,13%</span> e CPC de R$1,15. Já a "Público Envolvimento" teve CTR de apenas{" "}
        <span className="highlight">0,43%</span> com CPC de R$5,37 — público frio que não respondeu ao criativo. Com
        orçamento tão restrito, não há massa crítica para o algoritmo otimizar.{" "}
        <span className="highlight">Mínimo recomendado: R$20-30/dia</span> por campanha para sair da fase de
        aprendizado.
      </>
    ),
  },
  {
    badge: "padrão",
    badgeClass: "badge-info",
    title: "Pico de atividade concentrado em 1 semana",
    content: (
      <>
        Os gráficos de visualizações, interações e cliques mostram um{" "}
        <span className="highlight">pico concentrado entre 11-16 de abril</span>, depois caem para quase zero. Isso
        sugere que houve 1-2 conteúdos que performaram bem nesse período, mas a frequência de publicação não se manteve.
        Sem constância, o algoritmo reduz a distribuição. Para manter o crescimento, é essencial publicar{" "}
        <span className="metric-inline">3-5x por semana</span> de forma consistente.
      </>
    ),
  },
  {
    badge: "oportunidade",
    badgeClass: "badge-warning",
    title: "31 seguidores novos com 1.900 de alcance — potencial de captação subaproveitado",
    content: (
      <>
        Taxa de conversão alcance → seguidor de <span className="metric-inline">1,6%</span>. Benchmark para nicho
        jurídico é 2-4%. O perfil está alcançando pessoas novas, mas não convencendo elas a seguir. Isso reforça que o
        conteúdo precisa de <span className="highlight">ganchos mais fortes</span>, CTAs de "siga para mais dicas" e um
        posicionamento claro na bio e nos primeiros 3 segundos de cada conteúdo.
      </>
    ),
  },
];

function InsightItem({ insight, defaultOpen = false }: { insight: Insight; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`insight-item ${open ? "open" : ""}`}>
      <button className="insight-header" onClick={() => setOpen(!open)}>
        <div className="insight-header-left">
          <span className={`badge ${insight.badgeClass}`}>{insight.badge}</span>
          <h3>{insight.title}</h3>
        </div>
        <svg
          className="insight-arrow"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="insight-body">
        <div className="insight-content">{insight.content}</div>
      </div>
    </div>
  );
}

export default function InsightsSection() {
  return (
    <AnimatedSection id="sec-insights">
      <div className="section-title">
        <div className="section-icon">💡</div>
        Insights Estratégicos
      </div>
      {insights.map((ins, i) => (
        <InsightItem key={i} insight={ins} defaultOpen={i === 0} />
      ))}
    </AnimatedSection>
  );
}
