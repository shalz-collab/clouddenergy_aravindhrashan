import { useState } from "react";
import { Lightbulb, TrendingDown, Zap, Clock, DollarSign, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface Recommendation {
  id: string;
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  savings: string;
  category: "efficiency" | "cost" | "maintenance" | "environment";
  implemented: boolean;
}

export default function Recommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([
    {
      id: "1",
      title: "Optimize HVAC Schedule",
      description: "Reduce HVAC operation during low occupancy hours (6 PM - 8 AM) to save energy while maintaining comfort.",
      impact: "high",
      savings: "₹15,000/month",
      category: "efficiency",
      implemented: false
    },
    {
      id: "2",
      title: "LED Lighting Upgrade",
      description: "Replace remaining fluorescent lights with smart LED systems for 40% energy reduction.",
      impact: "medium",
      savings: "₹8,500/month",
      category: "efficiency",
      implemented: false
    },
    {
      id: "3",
      title: "Power Factor Correction",
      description: "Install capacitor banks to improve power factor from 0.87 to 0.95, reducing utility charges.",
      impact: "medium",
      savings: "₹12,000/month",
      category: "cost",
      implemented: false
    },
    {
      id: "4",
      title: "Preventive Maintenance",
      description: "Schedule quarterly maintenance for HVAC systems to prevent 15% efficiency loss.",
      impact: "high",
      savings: "₹20,000/year",
      category: "maintenance",
      implemented: true
    },
    {
      id: "5",
      title: "Solar Panel Integration",
      description: "Install 50kW rooftop solar system to offset 30% of energy consumption.",
      impact: "high",
      savings: "₹35,000/month",
      category: "environment",
      implemented: false
    },
    {
      id: "6",
      title: "Smart Sensors Installation",
      description: "Deploy occupancy sensors for automatic lighting and climate control in conference rooms.",
      impact: "medium",
      savings: "₹6,000/month",
      category: "efficiency",
      implemented: false
    }
  ]);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high": return "text-destructive bg-destructive/10";
      case "medium": return "text-warning bg-warning/10";
      case "low": return "text-energy-green bg-energy-green/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "efficiency": return <Zap className="w-4 h-4" />;
      case "cost": return <DollarSign className="w-4 h-4" />;
      case "maintenance": return <Clock className="w-4 h-4" />;
      case "environment": return <Leaf className="w-4 h-4" />;
      default: return <Lightbulb className="w-4 h-4" />;
    }
  };

  const handleImplement = (id: string) => {
    setRecommendations(prev => 
      prev.map(rec => 
        rec.id === id ? { ...rec, implemented: true } : rec
      )
    );
  };

  const totalSavings = recommendations
    .filter(r => !r.implemented)
    .reduce((sum, r) => sum + parseInt(r.savings.replace(/[^\d]/g, '')), 0);

  return (
    <div className="flex-1 overflow-auto">
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Smart Recommendations</h1>
            <p className="text-muted-foreground">AI-powered energy optimization suggestions</p>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Potential Monthly Savings</p>
            <p className="text-2xl font-bold text-energy-green">₹{totalSavings.toLocaleString()}</p>
          </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-energy-blue/10 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-energy-blue" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {recommendations.length}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Recommendations</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-energy-green/10 rounded-lg flex items-center justify-center">
                  <TrendingDown className="w-5 h-5 text-energy-green" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {recommendations.filter(r => r.implemented).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Implemented</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {recommendations.filter(r => !r.implemented).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-destructive" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {recommendations.filter(r => r.impact === "high").length}
                  </p>
                  <p className="text-sm text-muted-foreground">High Impact</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          {recommendations.map((recommendation) => (
            <Card key={recommendation.id} className={recommendation.implemented ? "opacity-60" : ""}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                      {getCategoryIcon(recommendation.category)}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{recommendation.title}</CardTitle>
                      <CardDescription className="mt-2">
                        {recommendation.description}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${getImpactColor(recommendation.impact)}`}>
                      {recommendation.impact.toUpperCase()} IMPACT
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{recommendation.savings}</p>
                      <p className="text-xs text-muted-foreground">Estimated Savings</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground capitalize">
                      {recommendation.category} Optimization
                    </span>
                  </div>
                  {recommendation.implemented ? (
                    <Button disabled variant="outline" size="sm">
                      ✓ Implemented
                    </Button>
                  ) : (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button 
                        size="sm"
                        onClick={() => handleImplement(recommendation.id)}
                        className="bg-primary text-primary-foreground hover:bg-primary/90"
                      >
                        Implement
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}