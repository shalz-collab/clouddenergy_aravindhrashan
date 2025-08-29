import { useState, useEffect } from "react";
import { Activity, Zap, Gauge, AlertTriangle } from "lucide-react";

export default function RealTimeMonitoring() {
  const [currentPower, setCurrentPower] = useState(2847);
  const [voltage, setVoltage] = useState(230);
  const [frequency, setFrequency] = useState(50);
  const [powerFactor, setPowerFactor] = useState(0.92);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time data changes
      setCurrentPower(prev => prev + (Math.random() - 0.5) * 100);
      setVoltage(prev => prev + (Math.random() - 0.5) * 5);
      setFrequency(prev => prev + (Math.random() - 0.5) * 0.5);
      setPowerFactor(prev => Math.max(0.8, Math.min(1, prev + (Math.random() - 0.5) * 0.05)));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Real-time Monitoring</h1>
            <p className="text-muted-foreground">Live power consumption and system metrics</p>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
            <span className="text-sm font-medium text-energy-green">Live Data Stream</span>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">Current Power</h3>
              <Zap className="w-5 h-5 text-energy-blue" />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-foreground">{Math.round(currentPower)}</div>
              <div className="text-sm text-muted-foreground">Watts</div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">Voltage</h3>
              <Gauge className="w-5 h-5 text-energy-green" />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-foreground">{Math.round(voltage)}</div>
              <div className="text-sm text-muted-foreground">Volts</div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">Frequency</h3>
              <Activity className="w-5 h-5 text-energy-orange" />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-foreground">{frequency.toFixed(1)}</div>
              <div className="text-sm text-muted-foreground">Hz</div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-muted-foreground">Power Factor</h3>
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-foreground">{powerFactor.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">Ratio</div>
            </div>
          </div>
        </div>

        {/* Power Trend Chart */}
        <div className="bg-card p-6 rounded-xl shadow-card border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Power Consumption Trend</h2>
          <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <Activity className="w-16 h-16 text-energy-blue mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Live Chart Visualization</p>
              <p className="text-xs text-muted-foreground">Real-time power data streaming</p>
            </div>
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-card p-6 rounded-xl shadow-card border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">System Alerts</h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <div>
                <p className="font-medium text-foreground">Power Factor Low</p>
                <p className="text-sm text-muted-foreground">Current: {powerFactor.toFixed(2)} - Recommended: &gt;0.95</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 p-3 bg-energy-green/10 border border-energy-green/20 rounded-lg">
              <Zap className="w-5 h-5 text-energy-green" />
              <div>
                <p className="font-medium text-foreground">Normal Operation</p>
                <p className="text-sm text-muted-foreground">All systems running within optimal parameters</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}