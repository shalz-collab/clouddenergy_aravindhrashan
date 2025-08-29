import { FileBarChart, TrendingUp, Download, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Analytics() {
  const reports = [
    {
      id: 1,
      title: "Monthly Energy Report",
      period: "August 2025",
      type: "Consumption Analysis",
      size: "2.3 MB",
      generated: "2 hours ago"
    },
    {
      id: 2,
      title: "Cost Savings Analysis",
      period: "Q3 2025",
      type: "Financial Report",
      size: "1.8 MB",
      generated: "1 day ago"
    },
    {
      id: 3,
      title: "Device Performance",
      period: "Last 30 Days",
      type: "Technical Report",
      size: "3.1 MB",
      generated: "3 days ago"
    }
  ];

  return (
    <div className="flex-1 overflow-auto">
      <header className="bg-card border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics & Reports</h1>
            <p className="text-muted-foreground">Comprehensive energy usage analysis and reporting</p>
          </div>
          
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Generate Report
          </Button>
        </div>
      </header>

      <main className="p-6 space-y-6">
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-energy-blue/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-energy-blue" />
              </div>
              <h3 className="font-semibold text-foreground">Efficiency Trend</h3>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-foreground">+12%</p>
              <p className="text-sm text-energy-green">Improvement this month</p>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-energy-green/10 rounded-lg flex items-center justify-center">
                <FileBarChart className="w-5 h-5 text-energy-green" />
              </div>
              <h3 className="font-semibold text-foreground">Peak Hours</h3>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-foreground">2:30 PM</p>
              <p className="text-sm text-muted-foreground">Average peak time</p>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-card border border-border">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-energy-orange/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-energy-orange" />
              </div>
              <h3 className="font-semibold text-foreground">Report Frequency</h3>
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-foreground">Weekly</p>
              <p className="text-sm text-muted-foreground">Auto-generation</p>
            </div>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-card rounded-xl shadow-card border border-border">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Recent Reports</h2>
          </div>
          
          <div className="divide-y divide-border">
            {reports.map((report) => (
              <div key={report.id} className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileBarChart className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-foreground">{report.title}</h3>
                    <p className="text-sm text-muted-foreground">{report.period}</p>
                    <p className="text-xs text-muted-foreground">{report.type} • {report.size}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Generated</p>
                    <p className="text-sm font-medium text-foreground">{report.generated}</p>
                  </div>
                  
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-card p-6 rounded-xl shadow-card border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Energy Consumption Analytics</h2>
          <div className="h-80 bg-muted rounded-lg flex items-center justify-center">
            <div className="text-center">
              <FileBarChart className="w-16 h-16 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Advanced Analytics Dashboard</p>
              <p className="text-xs text-muted-foreground">Interactive charts and data visualization</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}