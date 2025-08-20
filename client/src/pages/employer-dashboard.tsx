import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { mockEmployerActivity } from "@/lib/mock-data";
import { 
  Search,
  ShieldCheck,
  Timer,
  Download,
  CheckCircle,
  Clock,
  FolderSync,
  Plus,
  TrendingUp
} from "lucide-react";

export default function EmployerDashboard() {
  const { data: employer, isLoading: employerLoading } = useQuery({
    queryKey: ["/api/employers/E-2024-1203"],
  });

  const { data: backgroundChecks, isLoading: checksLoading } = useQuery({
    queryKey: ["/api/background-checks"],
  });

  if (employerLoading || checksLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="grid lg:grid-cols-3 gap-6">
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
              <Skeleton className="h-32" />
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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Employer Dashboard</h1>
          <p className="text-brand-gray">Employer ID: E-2024-1203 • Healthcare Staffing Solutions</p>
        </div>

        {/* Stats Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Active Checks</h4>
                <Search className="w-5 h-5 text-brand-blue" />
              </div>
              <p className="text-3xl font-bold text-brand-blue mb-2">247</p>
              <div className="flex items-center text-sm">
                <TrendingUp className="w-4 h-4 text-brand-green mr-1" />
                <span className="text-brand-gray">+23 this week</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Error Saves</h4>
                <ShieldCheck className="w-5 h-5 text-brand-green" />
              </div>
              <p className="text-3xl font-bold text-brand-green mb-2">94.2%</p>
              <p className="text-sm text-brand-gray">Above industry avg</p>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Avg Resolution</h4>
                <Timer className="w-5 h-5 text-brand-yellow" />
              </div>
              <p className="text-3xl font-bold text-brand-yellow mb-2">18h</p>
              <p className="text-sm text-brand-gray">Under 72h SLA</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-brand-blue hover:bg-blue-800" data-testid="new-background-check">
              <Plus className="w-4 h-4 mr-2" />
              Start New Check
            </Button>
            <Button variant="outline" data-testid="view-templates">
              Browse Templates
            </Button>
            <Button variant="outline" data-testid="compliance-report">
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Recent Activity */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {mockEmployerActivity.map((activity) => (
                <div key={activity.id} className="bg-white rounded-lg p-4 shadow-sm border border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 ${activity.color} rounded-full flex items-center justify-center`}>
                        {activity.icon === 'check' && <CheckCircle className="text-white text-xs" />}
                        {activity.icon === 'clock' && <Clock className="text-brand-blue text-xs" />}
                        {activity.icon === 'sync' && <FolderSync className="text-white text-xs" />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{activity.title}</p>
                        <p className="text-sm text-brand-gray">{activity.description}</p>
                      </div>
                    </div>
                    <span className="text-xs text-brand-gray">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fairness Analytics */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Fairness Analytics</h3>
            <Card className="bg-slate-50">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-brand-blue">847</p>
                    <p className="text-sm text-brand-gray">Clean-Slate Applied</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-brand-green">156</p>
                    <p className="text-sm text-brand-gray">Errors Prevented</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Dispute Resolution Rate</span>
                    <Badge className="bg-brand-green text-white">98.4%</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Avg Processing Time</span>
                    <Badge className="bg-brand-blue text-white">28 hours</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Compliance Score</span>
                    <Badge className="bg-brand-green text-white">A+</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Worker Satisfaction</span>
                    <Badge className="bg-brand-yellow text-brand-blue">4.8/5</Badge>
                  </div>
                </div>

                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="download-analytics-report">
                  <Download className="w-4 h-4 mr-2" />
                  Download Full Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Workflow Summary */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Active Workflows</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Rideshare Screening</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Active Checks</span>
                  <span className="font-bold text-brand-blue">89</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Avg Time</span>
                  <span className="font-bold text-brand-green">22h</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" data-testid="manage-rideshare-workflow">
                  Manage Workflow
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Healthcare Assistant</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Active Checks</span>
                  <span className="font-bold text-brand-blue">134</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Avg Time</span>
                  <span className="font-bold text-brand-green">4.2d</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" data-testid="manage-healthcare-workflow">
                  Manage Workflow
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">Custom Workflow</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Active Checks</span>
                  <span className="font-bold text-brand-blue">24</span>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-gray">Avg Time</span>
                  <span className="font-bold text-brand-green">31h</span>
                </div>
                <Button variant="outline" size="sm" className="w-full" data-testid="manage-custom-workflow">
                  Manage Workflow
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
