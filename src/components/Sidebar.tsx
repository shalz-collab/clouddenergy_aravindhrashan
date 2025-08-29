import { 
  BarChart3, 
  Zap, 
  Settings, 
  Activity, 
  Lightbulb, 
  FileBarChart,
  Cloud,
  CircuitBoard,
  Home
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigationItems = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "monitoring", label: "Real-time Monitoring", icon: Activity },
  { id: "devices", label: "Device Management", icon: CircuitBoard },
  { id: "home", label: "Home Energy", icon: Home },
  { id: "analytics", label: "Analytics & Reports", icon: FileBarChart },
  { id: "recommendations", label: "Recommendations", icon: Lightbulb },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-72 bg-card border-r border-border flex flex-col shadow-card">
      {/* Logo/Brand Section */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-energy-gradient rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">CloudEnergy</h2>
            <p className="text-sm text-muted-foreground">Pro</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200",
                    activeTab === item.id
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Cloud Status */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-xl">
          <Cloud className="w-5 h-5 text-energy-green" />
          <div>
            <p className="text-sm font-medium text-foreground">Cloud Status</p>
            <p className="text-xs text-energy-green">Connected</p>
          </div>
        </div>
      </div>

      {/* Credit */}
      <div className="p-4 text-center border-t border-border">
        <p className="text-xs text-muted-foreground">
          Built by <span className="font-semibold">Aravinden & Dharshan</span>
        </p>
        <p className="text-xs text-muted-foreground mt-1">Energy Managers</p>
      </div>
    </div>
  );
}