"use client";

export default function Header() {
  return (
    <div className="header">
      <h1>
        relatório de <span>performance</span>
      </h1>
      <div className="header-period">
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        1 abr — 26 abr 2026 (26 dias)
      </div>
      <div className="header-sub">
        Dr. Wladmir Bonadio Filho · Advogado Trabalhista · @wladmirbonadiofilho_adv
      </div>
    </div>
  );
}
