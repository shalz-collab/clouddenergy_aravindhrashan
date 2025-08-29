import { useState, useEffect } from "react";
import { Home, Zap, Thermometer, Lightbulb, Car, TreePine } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

interface HomeDevice {
  id: string;
  name: string;
  type: string;
  power: number;
  isOn: boolean;
  icon: typeof Zap;
  room: string;
  schedule?: {
    enabled: boolean;
    onTime: string;
    offTime: string;
  };
}

export default function HomeEnergy() {
  const [totalConsumption, setTotalConsumption] = useState(3247);
  const [solarGeneration, setSolarGeneration] = useState(1850);
  const [homeDevices, setHomeDevices] = useState<HomeDevice[]>([
    {
      id: "1",
      name: "Central AC",
      type: "HVAC",
      power: 2400,
      isOn: true,
      icon: Thermometer,
      room: "Whole House",
      schedule: { enabled: true, onTime: "07:00", offTime: "23:00" }
    },
    {
      id: "2",
      name: "Living Room Lights",
      type: "Lighting",
      power: 240,
      isOn: true,
      icon: Lightbulb,
      room: "Living Room",
      schedule: { enabled: true, onTime: "18:00", offTime: "23:30" }
    },
    {
      id: "3",
      name: "Kitchen Appliances",
      type: "Appliances",
      power: 850,
      isOn: true,
      icon: Zap,
      room: "Kitchen",
      schedule: { enabled: false, onTime: "06:00", offTime: "22:00" }
    },
    {
      id: "4",
      name: "EV Charger",
      type: "Vehicle",
      power: 3200,
      isOn: false,
      icon: Car,
      room: "Garage",
      schedule: { enabled: true, onTime: "22:00", offTime: "06:00" }
    },
    {
      id: "5",
      name: "Garden Irrigation",
      type: "Outdoor",
      power: 120,
      isOn: false,
      icon: TreePine,
      room: "Garden",
      schedule: { enabled: true, onTime: "05:00", offTime: "06:00" }
    }
  ]);

  const [thermostatTemp, setThermostatTemp] = useState(24);
  const [autoMode, setAutoMode] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time energy data
      setTotalConsumption(prev => prev + (Math.random() - 0.5) * 100);
      setSolarGeneration(prev => Math.max(0, prev + (Math.random() - 0.5) * 50));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleDevice = (deviceId: string) => {
    setHomeDevices(prev => 
      prev.map(device => 
        device.id === deviceId 
          ? { ...device, isOn: !device.isOn }
          : device
      )
    );
  };

  const currentPower = homeDevices
    .filter(device => device.isOn)
    .reduce((sum, device) => sum + device.power, 0);

  const netConsumption = currentPower - solarGeneration;
  const savingsPercent = Math.round((solarGeneration / currentPower) * 100);

  return (
    <div className="flex-1 overflow-auto">
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Home className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Home Energy Management</h1>
              <p className="text-muted-foreground">Smart control for your home energy system</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-energy-green rounded-full animate-pulse" />
            <span className="text-sm font-medium text-energy-green">Smart Home Connected</span>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Energy Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-energy-blue/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-energy-blue" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{Math.round(currentPower)}W</p>
                  <p className="text-sm text-muted-foreground">Current Usage</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-energy-green/10 rounded-lg flex items-center justify-center">
                  <TreePine className="w-5 h-5 text-energy-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{Math.round(solarGeneration)}W</p>
                  <p className="text-sm text-muted-foreground">Solar Generation</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {Math.round(Math.abs(netConsumption))}W
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {netConsumption > 0 ? "Grid Import" : "Grid Export"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-energy-green/10 rounded-lg flex items-center justify-center">
                  <span className="text-sm font-bold text-energy-green">{savingsPercent}%</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">₹2,840</p>
                  <p className="text-sm text-muted-foreground">Monthly Savings</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Climate Control */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-primary" />
                <div>
                  <CardTitle>Climate Control</CardTitle>
                  <CardDescription>Smart thermostat and HVAC management</CardDescription>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Auto Mode</span>
                <Switch checked={autoMode} onCheckedChange={setAutoMode} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Target Temperature</p>
                <p className="text-3xl font-bold text-foreground">{thermostatTemp}°C</p>
              </div>
              <div className="w-64">
                <Slider
                  value={[thermostatTemp]}
                  onValueChange={(value) => setThermostatTemp(value[0])}
                  min={16}
                  max={30}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                  <span>16°C</span>
                  <span>30°C</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground">Current</p>
                <p className="font-semibold">23°C</p>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground">Humidity</p>
                <p className="font-semibold">58%</p>
              </div>
              <div className="text-center p-3 bg-muted rounded-lg">
                <p className="text-muted-foreground">Mode</p>
                <p className="font-semibold">{autoMode ? "Auto" : "Manual"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Device Control */}
        <Card>
          <CardHeader>
            <CardTitle>Smart Device Control</CardTitle>
            <CardDescription>Monitor and control connected home devices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {homeDevices.map((device) => {
                const Icon = device.icon;
                return (
                  <div
                    key={device.id}
                    className={`p-4 border rounded-lg transition-all ${
                      device.isOn ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          device.isOn ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{device.name}</p>
                          <p className="text-xs text-muted-foreground">{device.room}</p>
                        </div>
                      </div>
                      <Switch
                        checked={device.isOn}
                        onCheckedChange={() => toggleDevice(device.id)}
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Power Draw</span>
                        <span className="font-medium">{device.power}W</span>
                      </div>
                      {device.schedule && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Scheduled</span>
                          <span className="font-medium">
                            {device.schedule.enabled ? 
                              `${device.schedule.onTime} - ${device.schedule.offTime}` : 
                              "Manual"
                            }
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Energy Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Peak Usage</span>
                <span className="font-medium">4.2 kW at 2:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Solar Peak</span>
                <span className="font-medium">3.8 kW at 12:45 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Grid Export</span>
                <span className="font-medium text-energy-green">2.3 kWh</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Cost Savings</span>
                <span className="font-medium text-energy-green">₹94 today</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Eco Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">CO₂ Avoided</span>
                <span className="font-medium text-energy-green">8.4 kg today</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Trees Equivalent</span>
                <span className="font-medium text-energy-green">0.38 trees</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Energy Independence</span>
                <span className="font-medium">{100 - savingsPercent}% grid reliance</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monthly CO₂</span>
                <span className="font-medium text-energy-green">-156 kg offset</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}