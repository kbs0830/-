import type { Metadata } from "next";
import { loadStations } from "@/lib/stations";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";
import ScrollEffects from "@/components/ScrollEffects";
import IntroSection from "@/components/sections/IntroSection";
import OrgSection from "@/components/sections/OrgSection";
import HistorySection from "@/components/sections/HistorySection";
import MeaningSection from "@/components/sections/MeaningSection";
import QASection from "@/components/sections/QASection";
import SupportSection from "@/components/sections/SupportSection";
import MembersSection from "@/components/sections/MembersSection";
import EventsSection from "@/components/sections/EventsSection";

export const metadata: Metadata = {
  title: "团‧鐵道 | Tuan Rail & Transit Society",
  description: "团‧鐵道：團結、鐵路文化與公共運輸的青年社群。",
  openGraph: {
    title: "团‧鐵道｜公共運輸文化社群",
    description: "團結、鐵路與公共運輸，一起前進。",
    images: ["/logo.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export default function HomePage() {
  const stations = loadStations(100);

  return (
    <div className="home-rebuild">
      <PageLoader />

      <div className="station-status-bar" aria-hidden="true">
        <div className="ssb-inner">
          <span className="ssb-segment">
            <span className="ssb-pulse-dot" />
            <span>団•鐵道 文化社群</span>
          </span>
          <span className="ssb-divider" aria-hidden="true">｜</span>
          <span className="ssb-segment ssb-mono">TW · TRANSIT · 2026</span>
          <span className="ssb-divider" aria-hidden="true">｜</span>
          <span className="ssb-segment ssb-status">
            <span className="ssb-status-dot" />
            系統運行中
          </span>
        </div>
      </div>

      <ScrollEffects />
      <Header />

      <div className="content-wrap">
        <main id="mainContent" className="layout" tabIndex={-1}>
          <IntroSection stations={stations} />
          <OrgSection />
          <HistorySection />
          <MeaningSection />
          <QASection />
          <SupportSection />
          <MembersSection />
          <EventsSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
