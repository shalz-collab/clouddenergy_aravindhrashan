import { useState } from "react";
import { CircuitBoard, Power, Settings, Wifi, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Device {
  id: string;
  name: string;
  type: string;
  status: "online" | "offline" | "maintenance";
  power: number;
  location: string;
  lastSeen: string;
}

export default function DeviceManagement() {
  const [devices] = useState<Device[]>([
    {
      id: "1",
      name: "HVAC System",
      type: "Climate Control",
      status: "online",
      power: 2400,
      location: "Building A - Floor 2",
      lastSeen: "Just now"
    },
    {
      id: "2",
      name: "LED Lighting Array",
      type: "Lighting",
      status: "online",
      power: 1200,
      location: "All Floors",
      lastSeen: "Just now"
    },
    {
      id: "3",
      name: "Server Room Cooling",
      type: "Data Center",
      status: "maintenance",
      power: 3100,
      location: "Basement",
      lastSeen: "5 min ago"
    },
    {
      id: "4",
      name: "Emergency Lighting",
      type: "Safety",
      status: "offline",
      power: 0,
      location: "All Floors",
      lastSeen: "2 hours ago"
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "text-energy-green";
      case "offline": return "text-destructive";
      case "maintenance": return "text-warning";
      default: return "text-muted-foreground";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <Wifi className="w-4 h-4" />;
      case "offline": return <AlertCircle className="w-4 h-4" />;
      case "maintenance": return <Settings className="w-4 h-4" />;
      default: return <CircuitBoard className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Device Management</h1>
            <p className="text-muted-foreground">Monitor and control connected energy devices</p>
          </div>
          
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Add Device
          </Button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Device Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-energy-green/10 rounded-lg flex items-center justify-center">
                <CircuitBoard className="w-5 h-5 text-energy-green" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {devices.filter(d => d.status === "online").length}
                </p>
                <p className="text-sm text-muted-foreground">Online</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {devices.filter(d => d.status === "offline").length}
                </p>
                <p className="text-sm text-muted-foreground">Offline</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <Settings className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {devices.filter(d => d.status === "maintenance").length}
                </p>
                <p className="text-sm text-muted-foreground">Maintenance</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-energy-blue/10 rounded-lg flex items-center justify-center">
                <Power className="w-5 h-5 text-energy-blue" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {devices.reduce((sum, d) => sum + d.power, 0).toLocaleString()}W
                </p>
                <p className="text-sm text-muted-foreground">Total Power</p>
              </div>
            </div>
          </div>
        </div>

        {/* Device List */}
        <div className="bg-card rounded-xl shadow-card border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Connected Devices</h2>
          </div>
          
          <div className="divide-y divide-border">
            {devices.map((device) => (
              <div key={device.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                    <CircuitBoard className="w-6 h-6 text-muted-foreground" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-foreground">{device.name}</h3>
                    <p className="text-sm text-muted-foreground">{device.type}</p>
                    <p className="text-xs text-muted-foreground">{device.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-semibold text-foreground">{device.power.toLocaleString()}W</p>
                    <p className="text-xs text-muted-foreground">Power Draw</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className={getStatusColor(device.status)}>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-medium capitalize ${getStatusColor(device.status)}`}>
                        {device.status}
                      </p>
                      <p className="text-xs text-muted-foreground">{device.lastSeen}</p>
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}