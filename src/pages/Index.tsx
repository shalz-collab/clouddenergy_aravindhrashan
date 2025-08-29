import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import RealTimeMonitoring from "@/components/RealTimeMonitoring";
import DeviceManagement from "@/components/DeviceManagement";
import Analytics from "@/components/Analytics";
import Recommendations from "@/components/Recommendations";
import Settings from "@/components/Settings";
import HomeEnergy from "@/components/HomeEnergy";

const Index = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "monitoring":
        return <RealTimeMonitoring />;
      case "devices":
        return <DeviceManagement />;
      case "home":
        return <HomeEnergy />;
      case "analytics":
        return <Analytics />;
      case "recommendations":
        return <Recommendations />;
      case "settings":
        return <Settings />;
      default:
        return (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
              </h2>
              <p className="text-muted-foreground">Coming soon...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      {renderContent()}
    </div>
  );
};

export default Index;
