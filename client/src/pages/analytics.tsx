import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AnalyticsChart } from "@/components/charts/analytics-chart";
import { ProgressChart } from "@/components/charts/progress-chart";
import { mockAnalyticsData } from "@/lib/mock-data";
import { 
  TrendingUp,
  AlertTriangle,
  Bot,
  Shield,
  Download,
  Calendar,
  BarChart3
} from "lucide-react";

export default function Analytics() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ["/api/analytics"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="grid lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <Skeleton className="h-96" />
              <Skeleton className="h-96" />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Advanced Analytics</h1>
          <p className="text-brand-gray">Real-time insights across all screening activities</p>
        </div>

        {/* Key Metrics */}
        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Total Checks</h4>
                <BarChart3 className="w-5 h-5 text-brand-blue" />
              </div>
              <p className="text-3xl font-bold text-brand-blue mb-2">
                {mockAnalyticsData.today.totalChecks.toLocaleString()}
              </p>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-brand-green mr-1" />
                <span className="text-brand-green">↑ 23% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Disputes Filed</h4>
                <AlertTriangle className="w-5 h-5 text-brand-yellow" />
              </div>
              <p className="text-3xl font-bold text-brand-yellow mb-2">
                {mockAnalyticsData.today.disputesFiled}
              </p>
              <p className="text-sm text-brand-gray">1.1% of total checks</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">AI False Positives</h4>
                <Bot className="w-5 h-5 text-red-500" />
              </div>
              <p className="text-3xl font-bold text-red-500 mb-2">
                {mockAnalyticsData.today.aiFalsePositives}
              </p>
              <p className="text-sm text-brand-gray">0.18% error rate</p>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm border border-slate-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Clean-Slate Applied</h4>
                <Shield className="w-5 h-5 text-brand-green" />
              </div>
              <p className="text-3xl font-bold text-brand-green mb-2">
                {mockAnalyticsData.today.cleanSlateApplied.toLocaleString()}
              </p>
              <p className="text-sm text-brand-gray">22% of checks</p>
            </CardContent>
          </Card>
        </div>

        {/* Time Period Analytics */}
        <Card className="shadow-sm border border-slate-200 overflow-hidden mb-12">
          <CardHeader className="bg-slate-50 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-bold text-slate-900">Check Activity Over Time</CardTitle>
              <div className="flex space-x-2">
                <Button size="sm" className="bg-brand-blue text-white" data-testid="period-day">
                  Day
                </Button>
                <Button size="sm" variant="outline" data-testid="period-month">
                  Month
                </Button>
                <Button size="sm" variant="outline" data-testid="period-year">
                  Year
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-blue mb-1">
                  {mockAnalyticsData.today.identityChecks}
                </div>
                <div className="text-sm text-brand-gray">Identity Checks</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div className="bg-brand-blue h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-green mb-1">
                  {mockAnalyticsData.today.criminalChecks}
                </div>
                <div className="text-sm text-brand-gray">Criminal Checks</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div className="bg-brand-green h-2 rounded-full" style={{width: '72%'}}></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-brand-yellow mb-1">
                  {mockAnalyticsData.today.drivingRecords}
                </div>
                <div className="text-sm text-brand-gray">Driving Records</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div className="bg-brand-yellow h-2 rounded-full" style={{width: '38%'}}></div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-600 mb-1">
                  {mockAnalyticsData.today.referenceChecks}
                </div>
                <div className="text-sm text-brand-gray">Reference Checks</div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div className="bg-slate-600 h-2 rounded-full" style={{width: '22%'}}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Regional Breakdown & Performance */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <AnalyticsChart 
            title="Regional Activity" 
            data={mockAnalyticsData.regional}
          />
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-900">Performance Metrics</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ProgressChart data={mockAnalyticsData.performance} />
            </CardContent>
          </Card>
        </div>

        {/* Insights & Actions */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-900">Key Insights</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h6 className="font-semibold text-slate-900 flex items-center mb-2">
                    <TrendingUp className="w-4 h-4 text-brand-green mr-2" />
                    Positive Trend
                  </h6>
                  <p className="text-brand-gray text-sm">
                    Error prevention rate improved by 2.3% this month, reducing false rejections significantly.
                  </p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h6 className="font-semibold text-slate-900 flex items-center mb-2">
                    <AlertTriangle className="w-4 h-4 text-brand-yellow mr-2" />
                    Action Needed
                  </h6>
                  <p className="text-brand-gray text-sm">
                    California region shows 15% increase in disputes. Review Clean-Slate implementation.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h6 className="font-semibold text-slate-900 flex items-center mb-2">
                    <Shield className="w-4 h-4 text-brand-blue mr-2" />
                    Compliance Update
                  </h6>
                  <p className="text-brand-gray text-sm">
                    22% of checks benefited from Clean-Slate protection, ensuring fair screening practices.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold text-slate-900">Export & Reports</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="export-full-report">
                  <Download className="w-4 h-4 mr-2" />
                  Full Analytics Report (PDF)
                </Button>
                <Button variant="outline" className="w-full" data-testid="export-compliance-report">
                  <Download className="w-4 h-4 mr-2" />
                  Compliance Report
                </Button>
                <Button variant="outline" className="w-full" data-testid="export-performance-metrics">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Performance Metrics (CSV)
                </Button>
                <Button variant="outline" className="w-full" data-testid="schedule-report">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Automated Reports
                </Button>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <h6 className="font-semibold text-slate-900 mb-2">Report Frequency</h6>
                <div className="text-sm text-brand-gray space-y-1">
                  <p>• Daily: Performance metrics</p>
                  <p>• Weekly: Compliance summary</p>
                  <p>• Monthly: Full analytics report</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
