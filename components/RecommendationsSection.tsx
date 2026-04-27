"use client";

import AnimatedSection from "./AnimatedSection";

const recs = [
  {
    title: "Aumentar frequência para 4-5 posts/semana",
    body: "O pico de 11-16 abr prova que o algoritmo distribui quando há conteúdo. Após essa semana, as métricas caíram a zero. Consistência é o multiplicador número 1 — publicar Reels 3x/semana + carrosséis 2x/semana.",
  },
  {
    title: "Fortalecer CTAs em todo conteúdo",
    body: "23 interações em 2.500 views = engajamento de 0,92%. Adicionar chamadas diretas: 'salve para consultar depois', 'comente SIM se passou por isso', 'compartilhe com alguém que precisa saber'. Cada post precisa de 1 CTA claro.",
  },
  {
    title: "Escalar orçamento de ads para R$30/dia",
    body: "R$63,90 em 30 dias (R$2,13/dia) não dá volume para o algoritmo do Meta otimizar. A campanha 'Teste de Criativo Infinito' com CTR 3,13% é promissora — concentrar budget nela e eliminar 'Público Envolvimento' (CTR 0,43%).",
  },
  {
    title: "Criar conteúdo de conversão (cases + bastidores)",
    body: "A taxa de conversão perfil→link de 13,4% mostra que quem visita o perfil se interessa. Agora é preciso trazer mais gente: cases reais de processos (sem expor cliente), bastidores do dia a dia jurídico, antes/depois de resultados.",
  },
  {
    title: "Otimizar gancho dos primeiros 3 segundos",
    body: "Alcance de 1.900 com apenas 31 seguidores novos (1,6%) indica que o conteúdo não prende atenção suficiente para gerar follow. Testar hooks como: 'Você sabia que tem direito a...', 'Erro que 90% dos trabalhadores cometem', 'O que seu advogado não te conta'.",
  },
  {
    title: "Separar funis por ICP no tráfego pago",
    body: "Existem 2 ICPs distintos: clientes finais (trabalhistas) e advogados iniciantes (mentoria). As campanhas misturam os dois. Criar campanhas separadas com criativos, copies e landing pages específicas para cada ICP gera conversão muito maior.",
  },
  {
    title: "Implementar Stories diários",
    body: "Nenhum dado de Stories apareceu — provavelmente não está usando. Stories geram proximidade, mantêm o perfil no topo do feed e convertem em visitas ao perfil. Mínimo: 3-5 stories/dia com enquetes, perguntas e bastidores.",
  },
  {
    title: 'Matar campanha "Público Envolvimento"',
    body: "CTR de 0,43% e CPC de R$5,37 — 5x pior que a melhor campanha. O público de envolvimento não está convertendo. Redirecionar esse orçamento de R$16,11 para a campanha que já tem CTR de 3,13% e CPC de R$1,15.",
  },
];

export default function RecommendationsSection() {
  return (
    <AnimatedSection id="sec-recs">
      <div className="section-title">
        <div className="section-icon">🚀</div>
        Recomendações Estratégicas
      </div>
      <div className="rec-grid">
        {recs.map((r, i) => (
          <div key={i} className="rec-card">
            <div className="rec-num">{i + 1}</div>
            <div>
              <h4>{r.title}</h4>
              <p>{r.body}</p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
