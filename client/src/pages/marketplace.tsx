import { useQuery } from "@tanstack/react-query";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { workflowSteps } from "@/lib/mock-data";
import { 
  Car,
  UserRound,
  Truck,
  CheckCircle,
  Shield,
  FolderSync,
  Gavel,
  Plus,
  Filter
} from "lucide-react";

export default function Marketplace() {
  const { data: templates, isLoading } = useQuery({
    queryKey: ["/api/workflow-templates"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-6">
            <Skeleton className="h-8 w-64" />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <Skeleton key={i} className="h-96" />
              ))}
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
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">HR Workflow Marketplace</h1>
          <p className="text-xl text-brand-gray">Pre-built, legally compliant screening workflows that auto-update with regulation changes</p>
        </div>

        {/* Marketplace Filters */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          <Button className="bg-brand-blue text-white" data-testid="filter-all">
            <Filter className="w-4 h-4 mr-2" />
            All Industries
          </Button>
          <Button variant="outline" className="hover:border-brand-blue hover:text-brand-blue" data-testid="filter-healthcare">
            Healthcare
          </Button>
          <Button variant="outline" className="hover:border-brand-blue hover:text-brand-blue" data-testid="filter-gig">
            Gig Economy
          </Button>
          <Button variant="outline" className="hover:border-brand-blue hover:text-brand-blue" data-testid="filter-delivery">
            Delivery
          </Button>
          <Button variant="outline" className="hover:border-brand-blue hover:text-brand-blue" data-testid="filter-staffing">
            Staffing
          </Button>
        </div>

        {/* Workflow Templates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {templates && templates.map((template: any) => {
            const getTemplateIcon = (industry: string) => {
              switch (industry) {
                case "Gig Economy": return <Car className="text-white" />;
                case "Healthcare": return <UserRound className="text-white" />;
                case "Delivery": return <Truck className="text-white" />;
                default: return <CheckCircle className="text-white" />;
              }
            };

            const getIndustryColor = (industry: string) => {
              switch (industry) {
                case "Gig Economy": return "from-green-500 to-green-600";
                case "Healthcare": return "from-blue-500 to-blue-600";
                case "Delivery": return "from-orange-500 to-orange-600";
                default: return "from-slate-500 to-slate-600";
              }
            };

            return (
              <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className={`bg-gradient-to-r ${getIndustryColor(template.industry)} p-4`}>
                  <div className="flex items-center justify-between">
                    <h4 className="text-white font-bold text-lg">{template.name}</h4>
                    {getTemplateIcon(template.industry)}
                  </div>
                  <p className="text-green-100 text-sm">{template.industry}</p>
                </div>
                
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {template.badges && template.badges.map((badge: string, index: number) => (
                      <Badge 
                        key={index} 
                        className={
                          badge.includes("Fairness") ? "bg-green-100 text-green-700" :
                          badge.includes("Clean-Slate") ? "bg-blue-100 text-blue-700" :
                          "bg-yellow-100 text-yellow-700"
                        }
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="space-y-2 mb-6 text-sm">
                    {template.steps && template.steps.slice(0, 4).map((step: any, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-brand-green" />
                        <span className="text-slate-700">{step.name}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between mb-4 text-sm">
                    <span className="text-brand-gray">{template.estimatedTime}</span>
                    <span className="font-bold text-brand-blue">
                      ${(template.cost / 100).toFixed(0)}/check
                    </span>
                  </div>
                  
                  <Button 
                    className="w-full bg-brand-blue hover:bg-blue-800" 
                    data-testid={`adopt-workflow-${template.id}`}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adopt This Workflow
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Featured Workflow Detail */}
        <Card className="overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-bold text-2xl mb-2">Rideshare Screening Flow</h3>
                <p className="text-green-100">Complete workflow breakdown</p>
              </div>
              <div className="text-center">
                <div className="text-white text-3xl font-bold">$15</div>
                <div className="text-green-100 text-sm">per check</div>
              </div>
            </div>
          </div>
          
          <div className="p-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-6">Workflow Steps</h4>
                <div className="space-y-4">
                  {workflowSteps.rideshare.map((step) => (
                    <div key={step.step} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {step.step}
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-900">{step.title}</h5>
                        <p className="text-brand-gray text-sm">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-6">Compliance Features</h4>
                <div className="space-y-4 mb-8">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <Shield className="text-brand-green" />
                      <div>
                        <h6 className="font-semibold text-slate-900">Clean-Slate Protection</h6>
                        <p className="text-brand-gray text-sm">Automatically excludes sealed/expunged records</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <FolderSync className="text-brand-blue" />
                      <div>
                        <h6 className="font-semibold text-slate-900">Auto-Updates</h6>
                        <p className="text-brand-gray text-sm">Template updates automatically with law changes</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <Gavel className="text-brand-yellow" />
                      <div>
                        <h6 className="font-semibold text-slate-900">Legal Compliance</h6>
                        <p className="text-brand-gray text-sm">FCRA compliant with jurisdiction-specific rules</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 rounded-lg p-4 mb-6">
                  <h6 className="font-semibold text-slate-900 mb-2">Author</h6>
                  <p className="text-brand-gray text-sm">Consultant ID: C-2024-0198 - Employment Law Specialist</p>
                  <p className="text-brand-gray text-sm">Rev-share contributor, auto-updated workflow</p>
                </div>
                
                <Button 
                  className="w-full bg-brand-blue hover:bg-blue-800 text-lg py-4" 
                  data-testid="adopt-rideshare-detailed"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adopt This Workflow
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
