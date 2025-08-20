import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { mockReviewerCases, mockReviewerActivity } from "@/lib/mock-data";
import { 
  Clock,
  CheckCircle,
  Target,
  Check,
  X,
  AlertCircle,
  FileText
} from "lucide-react";

export default function ReviewerDashboard() {
  const { data: reviewerCases, isLoading: casesLoading } = useQuery({
    queryKey: ["/api/reviewer-cases"],
  });

  if (casesLoading) {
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
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Reviewer Operations Dashboard</h1>
          <p className="text-brand-gray">Reviewer ID: R-2024-0456 • Efficient human oversight for AI-flagged cases</p>
        </div>

        {/* Review Queue Stats */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Pending Reviews</h4>
                <Clock className="w-5 h-5 text-brand-yellow" />
              </div>
              <p className="text-3xl font-bold text-brand-yellow mb-2">23</p>
              <p className="text-sm text-brand-gray">2 high priority</p>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Resolved Today</h4>
                <CheckCircle className="w-5 h-5 text-brand-green" />
              </div>
              <p className="text-3xl font-bold text-brand-green mb-2">47</p>
              <p className="text-sm text-brand-gray">Avg: 18 min/case</p>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-slate-900">Accuracy Rate</h4>
                <Target className="w-5 h-5 text-brand-blue" />
              </div>
              <p className="text-3xl font-bold text-brand-blue mb-2">98.7%</p>
              <p className="text-sm text-brand-gray">Quality score</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Review Queue */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Review Queue</h3>
            <Card className="bg-slate-50">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockReviewerCases.map((case_) => (
                    <div key={case_.id} className={`bg-white border-l-4 ${case_.color} rounded-lg p-4`}>
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-semibold text-slate-900">Case ID: {case_.id}</h5>
                        <Badge 
                          className={
                            case_.priority === 'high' ? 'bg-red-100 text-red-700' :
                            case_.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }
                        >
                          {case_.priority.charAt(0).toUpperCase() + case_.priority.slice(1)} Priority
                        </Badge>
                      </div>
                      <p className="text-brand-gray text-sm mb-3">{case_.description}</p>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          className="bg-brand-green hover:bg-green-600 text-white"
                          data-testid={`approve-${case_.id}`}
                        >
                          <Check className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          data-testid={`reject-${case_.id}`}
                        >
                          <X className="w-4 h-4 mr-1" />
                          Reject
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-brand-yellow hover:bg-yellow-400 text-brand-blue"
                          data-testid={`request-info-${case_.id}`}
                        >
                          <AlertCircle className="w-4 h-4 mr-1" />
                          Request Info
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Case History Log */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Activity Log</h3>
            <Card className="bg-slate-50">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockReviewerActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3">
                      <div className={`w-8 h-8 ${activity.color} rounded-full flex items-center justify-center mt-1`}>
                        {activity.action === 'approved' && <Check className="text-white text-xs" />}
                        {activity.action === 'info_requested' && <AlertCircle className="text-brand-blue text-xs" />}
                        {activity.action === 'rejected' && <X className="text-white text-xs" />}
                        {activity.action === 'reopened' && <FileText className="text-white text-xs" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h6 className="font-medium text-slate-900">
                            Case {activity.id} {activity.action.charAt(0).toUpperCase() + activity.action.slice(1).replace('_', ' ')}
                          </h6>
                          <span className="text-xs text-brand-gray">{activity.time}</span>
                        </div>
                        <p className="text-sm text-brand-gray">
                          {activity.reviewer} - {activity.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Performance Summary</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-brand-gray">Cases Reviewed (Today)</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-2xl font-bold text-slate-900">47</p>
                <p className="text-sm text-brand-green">↑ 12% vs yesterday</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-brand-gray">Avg Review Time</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-2xl font-bold text-slate-900">18min</p>
                <p className="text-sm text-brand-green">↓ 3min vs target</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-brand-gray">Approval Rate</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-2xl font-bold text-slate-900">76.3%</p>
                <p className="text-sm text-brand-blue">Within normal range</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-brand-gray">Quality Score</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-2xl font-bold text-slate-900">98.7%</p>
                <p className="text-sm text-brand-green">Excellent performance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
