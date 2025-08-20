import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  QrCode,
  Share,
  Shield,
  FileText,
  Calendar
} from "lucide-react";

export default function WorkerDashboard() {
  const { data: worker, isLoading } = useQuery({
    queryKey: ["/api/workers/W-2024-8847"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Worker Dashboard</h1>
          <p className="text-brand-gray">Worker ID: W-2024-8847</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Current Check Status */}
          <Card>
            <CardHeader className="bg-brand-blue text-white">
              <CardTitle className="flex items-center justify-between">
                <span>Current Background Check</span>
                <Badge variant="secondary" className="bg-brand-yellow text-brand-blue">
                  In Progress
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Progress</span>
                  <span className="text-sm text-brand-gray">65% Complete</span>
                </div>
                <Progress value={65} className="w-full" />
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-brand-green" />
                    <span className="text-slate-700">Identity Verification</span>
                  </div>
                  <span className="text-xs text-brand-gray">Completed</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-brand-green" />
                    <span className="text-slate-700">DMV Record Check</span>
                  </div>
                  <span className="text-xs text-brand-gray">Completed</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-brand-yellow animate-pulse" />
                    <span className="text-slate-700">Criminal Background</span>
                  </div>
                  <span className="text-xs text-brand-gray">In Progress</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-400">Registry Search</span>
                  </div>
                  <span className="text-xs text-slate-400">Pending</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span className="text-slate-400">Final Review</span>
                  </div>
                  <span className="text-xs text-slate-400">Pending</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-brand-blue font-medium">Expected completion:</span>
                  <span className="text-brand-blue font-bold">18 hours remaining</span>
                </div>
              </div>

              <Button 
                variant="destructive" 
                className="w-full"
                data-testid="dispute-error-button"
              >
                <AlertTriangle className="w-4 h-4 mr-2" />
                Dispute an Error (72h guarantee)
              </Button>
            </CardContent>
          </Card>

          {/* MyFairPass Profile */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <QrCode className="w-5 h-5" />
                <span>MyFairPass Profile</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-brand-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="text-white text-3xl" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">Verified Profile</h4>
                <p className="text-brand-gray text-sm">Verification Code: MFP-8847-VLD</p>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Profile Status</span>
                  <Badge className="bg-brand-green text-white">Active</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Clean-Slate Applied</span>
                  <Badge className="bg-brand-yellow text-brand-blue">✅ Yes</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Last Updated</span>
                  <span className="text-brand-gray text-sm">Dec 15, 2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Expiry Date</span>
                  <span className="text-brand-gray text-sm">Dec 15, 2025</span>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="share-profile-button">
                  <Share className="w-4 h-4 mr-2" />
                  Share MyFairPass
                </Button>
                <Button variant="outline" className="w-full" data-testid="download-profile-button">
                  <FileText className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Features */}
        <div className="grid lg:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white text-xs" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">DMV Check Completed</p>
                    <p className="text-brand-gray text-xs">2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center mt-1">
                    <CheckCircle className="text-white text-xs" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">Identity Verified</p>
                    <p className="text-brand-gray text-xs">1 day ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center mt-1">
                    <FileText className="text-brand-blue text-xs" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">Check Initiated</p>
                    <p className="text-brand-gray text-xs">2 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Protection Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Shield className="w-5 h-5 text-brand-green mt-1" />
                  <div>
                    <h6 className="font-semibold text-slate-900 text-sm">Clean-Slate Protection</h6>
                    <p className="text-brand-gray text-xs">Sealed records automatically excluded</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-brand-blue mt-1" />
                  <div>
                    <h6 className="font-semibold text-slate-900 text-sm">72-Hour Dispute SLA</h6>
                    <p className="text-brand-gray text-xs">Guaranteed resolution timeframe</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-brand-yellow mt-1" />
                  <div>
                    <h6 className="font-semibold text-slate-900 text-sm">Error Prevention</h6>
                    <p className="text-brand-gray text-xs">AI-powered accuracy checking</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Important Dates</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <h6 className="font-semibold text-slate-900 text-sm">Check Started</h6>
                  <p className="text-brand-gray text-xs">December 13, 2024</p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h6 className="font-semibold text-slate-900 text-sm">Expected Completion</h6>
                  <p className="text-brand-gray text-xs">December 16, 2024</p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <h6 className="font-semibold text-slate-900 text-sm">MyFairPass Expires</h6>
                  <p className="text-brand-gray text-xs">December 15, 2025</p>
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
