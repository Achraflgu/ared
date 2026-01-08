import { useState } from "react";
import { Header } from "./components/Header";
import { HomePage } from "./components/pages/HomePage";
import { ArtistProfile } from "./components/pages/ArtistProfile";
import { GalleryPage } from "./components/pages/GalleryPage";
import { ArtworkDetails } from "./components/pages/ArtworkDetails";
import { CrowdfundingPage } from "./components/pages/CrowdfundingPage";
import { LiveStreamPage } from "./components/pages/LiveStreamPage";
import { CommunityPage } from "./components/pages/CommunityPage";
import { PricingPage } from "./components/pages/PricingPage";
import { ArtistDashboard } from "./components/pages/ArtistDashboard";

type Page =
  | "home"
  | "artist"
  | "gallery"
  | "artwork"
  | "crowdfunding"
  | "live"
  | "community"
  | "pricing"
  | "dashboard"
  | "artists";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={handleNavigate} />;
      case "artist":
      case "artists":
        return <ArtistProfile onNavigate={handleNavigate} />;
      case "gallery":
        return <GalleryPage onNavigate={handleNavigate} />;
      case "artwork":
        return <ArtworkDetails onNavigate={handleNavigate} />;
      case "crowdfunding":
        return <CrowdfundingPage onNavigate={handleNavigate} />;
      case "live":
        return <LiveStreamPage onNavigate={handleNavigate} />;
      case "community":
        return <CommunityPage onNavigate={handleNavigate} />;
      case "pricing":
        return <PricingPage onNavigate={handleNavigate} />;
      case "dashboard":
        return <ArtistDashboard onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      {renderPage()}
    </div>
  );
}
