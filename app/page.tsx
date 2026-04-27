import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import KPISection from "@/components/KPISection";
import { InstagramChartsSection } from "@/components/ChartsSection";
import FunnelSection from "@/components/FunnelSection";
import { AdsKPISection, CampaignSection } from "@/components/AdsSection";
import InsightsSection from "@/components/InsightsSection";
import RecommendationsSection from "@/components/RecommendationsSection";

export default function Home() {
  return (
    <>
      <TopBar />
      <div className="container">
        <Header />
        <KPISection />
        <InstagramChartsSection />
        <FunnelSection />
        <AdsKPISection />
        <CampaignSection />
        <InsightsSection />
        <RecommendationsSection />
        <footer className="footer">
          <p>
            relatório gerado por <span className="brand">Avestra</span> — @wladmirbonadiofilho_adv — abril/2026
          </p>
        </footer>
      </div>
    </>
  );
}
