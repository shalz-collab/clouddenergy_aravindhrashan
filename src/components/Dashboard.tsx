import { useState, useEffect } from "react";
import { Bell, Maximize2 } from "lucide-react";
import MetricCard from "./MetricCard";
import StatusCard from "./StatusCard";
import { Zap, Users, DollarSign, TrendingUp, Calendar, Lightbulb } from "lucide-react";

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveStatus, setLiveStatus] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Energy Dashboard</h1>
            <p className="text-muted-foreground">Real-time monitoring and analytics</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
              <span className="text-sm font-medium text-energy-green">Live Data</span>
            </div>
            
            <div className="text-right">
              <div className="text-lg font-semibold text-foreground">{formatTime(currentTime)}</div>
              <div className="text-sm text-muted-foreground">{formatDate(currentTime)}</div>
            </div>
            
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div className="w-2 h-2 bg-destructive rounded-full" />
            </div>
            
            <div className="text-right">
              <div className="font-semibold text-foreground">Aravinden & Dharshan</div>
              <div className="text-sm text-muted-foreground">Energy Managers</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Consumption"
            value="2,847"
            unit="kWh"
            change="12% from last month"
            changeType="decrease"
            icon={<Zap className="w-5 h-5" />}
          />
          
          <MetricCard
            title="Active Devices"
            value="3"
            change="2 new devices"
            changeType="increase"
            icon={<Users className="w-5 h-5" />}
          />
          
          <MetricCard
            title="Cost Savings"
            value="₹103,950"
            change="18% increase"
            changeType="increase"
            icon={<DollarSign className="w-5 h-5" />}
          />
          
          <MetricCard
            title="Efficiency Score"
            value="87%"
            change="5% improvement"
            changeType="increase"
            icon={<TrendingUp className="w-5 h-5" />}
          />
        </div>

        {/* Real-time Monitoring and Device Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Real-time Energy Usage */}
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Real-time Energy Usage</h2>
                <p className="text-sm text-muted-foreground">Live monitoring of power consumption</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
                <span className="text-sm font-medium text-energy-green">Live</span>
              </div>
            </div>
            
            {/* Simulated real-time chart area */}
            <div className="h-48 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-energy-gradient rounded-full flex items-center justify-center mx-auto mb-2">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm text-muted-foreground">Real-time Chart</p>
                <p className="text-xs text-muted-foreground">Live power consumption data</p>
              </div>
            </div>
          </div>

          {/* Device Status */}
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">Device Status</h2>
                <p className="text-sm text-muted-foreground">Current device activity</p>
              </div>
              <Maximize2 className="w-5 h-5 text-muted-foreground" />
            </div>
            
            <div className="space-y-4">
              <StatusCard
                title="HVAC System"
                subtitle="Building A - Floor 2"
                status="active"
                value="2.4 kW"
                icon={<Calendar className="w-5 h-5 text-energy-blue" />}
              />
              
              <StatusCard
                title="LED Lighting"
                subtitle="All floors"
                status="active"
                value="1.2 kW"
                icon={<Lightbulb className="w-5 h-5 text-energy-orange" />}
              />
              
              <StatusCard
                title="Server Room"
                subtitle="Cooling system"
                status="warning"
                value="3.1 kW"
                icon={<Zap className="w-5 h-5 text-warning" />}
              />
            </div>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <h3 className="font-semibold text-foreground mb-2">Today's Peak</h3>
            <p className="text-2xl font-bold text-energy-blue">4.2 kW</p>
            <p className="text-sm text-muted-foreground">at 2:30 PM</p>
          </div>
          
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <h3 className="font-semibold text-foreground mb-2">Average Daily</h3>
            <p className="text-2xl font-bold text-energy-green">3.1 kW</p>
            <p className="text-sm text-muted-foreground">last 7 days</p>
          </div>
          
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <h3 className="font-semibold text-foreground mb-2">Next Maintenance</h3>
            <p className="text-2xl font-bold text-energy-orange">5 days</p>
            <p className="text-sm text-muted-foreground">HVAC System</p>
          </div>
        </div>
      </main>
    </div>
  );
}