import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle, 
  Clock, 
  User, 
  Building, 
  Car, 
  UserRound, 
  Truck, 
  Shield, 
  FolderSync, 
  Gavel,
  Search,
  ShieldCheck,
  Timer,
  Download,
  QrCode,
  Share,
  Star
} from "lucide-react";
import { Link } from "wouter";

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      
      {/* Worker Dashboard Section */}
      <section id="workers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Worker Dashboard</h2>
            <p className="text-xl text-brand-gray">Transparency and control over your background check journey</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Track Your Progress in Real-Time</h3>
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-brand-green" />
                  <span className="text-slate-700">Identity verification completed</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-brand-green" />
                  <span className="text-slate-700">DMV record pulled ✅</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6 text-brand-yellow animate-pulse" />
                  <span className="text-slate-700">Criminal background check in progress</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-6 h-6 text-slate-300" />
                  <span className="text-slate-400">Reference verification pending</span>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-brand-blue font-medium">Expected completion:</span>
                  <span className="text-brand-blue font-bold">24 hours remaining</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6">
              <Card className="shadow-sm border border-slate-200 overflow-hidden">
                <CardHeader className="bg-brand-blue text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">Worker ID: W-2024-8847</p>
                      <CardTitle className="text-white font-semibold text-lg">Background Check Status</CardTitle>
                    </div>
                    <Badge variant="secondary" className="bg-brand-yellow text-brand-blue">
                      In Progress
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h5 className="font-semibold text-slate-900">Check Progress</h5>
                    <span className="text-sm text-brand-gray">65% Complete</span>
                  </div>
                  
                  <Progress value={65} className="w-full mb-6" />

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <span className="text-slate-700">Identity Verification</span>
                      <CheckCircle className="w-5 h-5 text-brand-green" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <span className="text-slate-700">Criminal Background</span>
                      <Clock className="w-5 h-5 text-brand-yellow" />
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-400">Reference Check</span>
                      <Clock className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>

                  <Button 
                    variant="destructive" 
                    className="w-full"
                    data-testid="dispute-error-button"
                  >
                    Dispute an Error (72h guarantee)
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* MyFairPass Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Card className="p-8 shadow-sm border border-slate-200">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-brand-blue rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <QrCode className="text-white text-2xl" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">MyFairPass Profile</h4>
                <p className="text-brand-gray">Verification Code: MFP-8847-VLD</p>
              </div>
              
              <div className="bg-slate-50 rounded-xl p-6 mb-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white rounded-lg p-3">
                      <div className="w-12 h-12 bg-slate-200 rounded-lg mx-auto mb-2 flex items-center justify-center">
                        <QrCode className="w-6 h-6 text-slate-400" />
                      </div>
                      <p className="text-xs text-slate-600">QR Code</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Status</span>
                  <Badge className="bg-brand-green text-white">Verified</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Clean-Slate Status</span>
                  <Badge className="bg-brand-yellow text-brand-blue">✅ Applied</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-700">Last Updated</span>
                  <span className="text-brand-gray">Dec 15, 2024</span>
                </div>
              </div>

              <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="share-profile-button">
                <Share className="w-4 h-4 mr-2" />
                Share Profile
              </Button>
            </Card>

            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Portable Verification Profile</h3>
              <p className="text-lg text-brand-gray mb-6">
                Your MyFairPass is a portable, verified profile that you own and control. 
                Share it with any employer for instant, trusted background verification.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-green rounded-full flex items-center justify-center mt-1">
                    <Shield className="text-white text-xs" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Privacy Protected</h5>
                    <p className="text-brand-gray">You control what information is shared and with whom</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center mt-1">
                    <QrCode className="text-white text-xs" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Instant Access</h5>
                    <p className="text-brand-gray">QR code and shareable link for immediate verification</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-yellow rounded-full flex items-center justify-center mt-1">
                    <FolderSync className="text-brand-blue text-xs" />
                  </div>
                  <div>
                    <h5 className="font-semibold text-slate-900">Always Current</h5>
                    <p className="text-brand-gray">Automatically updated with latest verifications</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Employer Dashboard Section */}
      <section id="employers" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Employer Dashboard</h2>
            <p className="text-xl text-brand-gray">Complete screening oversight with compliance assurance</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-slate-900">Active Checks</h4>
                  <Search className="w-5 h-5 text-brand-blue" />
                </div>
                <p className="text-3xl font-bold text-brand-blue mb-2">247</p>
                <p className="text-sm text-brand-gray">+23 this week</p>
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

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Activity</h3>
              <div className="space-y-4">
                <div className="bg-slate-50 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center">
                      <CheckCircle className="text-white text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Check ID: C-2024-9871</p>
                      <p className="text-sm text-brand-gray">Rideshare workflow completed</p>
                    </div>
                  </div>
                  <span className="text-xs text-brand-gray">2m ago</span>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-brand-yellow rounded-full flex items-center justify-center">
                      <Clock className="text-brand-blue text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Dispute Case: D-2024-4432</p>
                      <p className="text-sm text-brand-gray">Name mismatch resolved</p>
                    </div>
                  </div>
                  <span className="text-xs text-brand-gray">15m ago</span>
                </div>

                <div className="bg-slate-50 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center">
                      <FolderSync className="text-white text-xs" />
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">Workflow Updated</p>
                      <p className="text-sm text-brand-gray">California Clean-Slate law applied</p>
                    </div>
                  </div>
                  <span className="text-xs text-brand-gray">1h ago</span>
                </div>
              </div>
            </div>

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
                      <span className="font-semibold text-brand-green">98.4%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Avg Processing Time</span>
                      <span className="font-semibold text-brand-blue">28 hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700">Compliance Score</span>
                      <span className="font-semibold text-brand-green">A+</span>
                    </div>
                  </div>

                  <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="download-report-button">
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* HR Workflow Marketplace Preview */}
      <section id="marketplace" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">HR Workflow Marketplace</h2>
            <p className="text-xl text-brand-gray">Pre-built, legally compliant screening workflows that auto-update with regulation changes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* Rideshare Template */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-bold text-lg">Rideshare Screening</h4>
                  <Car className="text-white" />
                </div>
                <p className="text-green-100 text-sm">Gig Economy</p>
              </div>
              
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-green-100 text-green-700">✅ Fairness Certified</Badge>
                  <Badge className="bg-blue-100 text-blue-700">⚖️ Clean-Slate</Badge>
                  <Badge className="bg-yellow-100 text-yellow-700">🔄 Auto-Update</Badge>
                </div>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Identity + Driver's License</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">DMV Driving Record</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Criminal Background</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Sex Offender Registry</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="text-brand-gray">24-48 hours</span>
                  <span className="font-bold text-brand-blue">$15/check</span>
                </div>
                
                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="adopt-rideshare-workflow">
                  Adopt This Workflow
                </Button>
              </CardContent>
            </Card>

            {/* Healthcare Template */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-bold text-lg">Healthcare Assistant</h4>
                  <UserRound className="text-white" />
                </div>
                <p className="text-blue-100 text-sm">Healthcare</p>
              </div>
              
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-green-100 text-green-700">✅ Fairness Certified</Badge>
                  <Badge className="bg-blue-100 text-blue-700">⚖️ Clean-Slate</Badge>
                  <Badge className="bg-yellow-100 text-yellow-700">🔄 Auto-Update</Badge>
                </div>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Enhanced ID Verification</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Criminal + Healthcare DB</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Professional References</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Drug Screening</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="text-brand-gray">3-5 days</span>
                  <span className="font-bold text-brand-blue">$32/check</span>
                </div>
                
                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="adopt-healthcare-workflow">
                  Adopt This Workflow
                </Button>
              </CardContent>
            </Card>

            {/* Delivery Template */}
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-white font-bold text-lg">Delivery Driver</h4>
                  <Truck className="text-white" />
                </div>
                <p className="text-orange-100 text-sm">Delivery</p>
              </div>
              
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className="bg-green-100 text-green-700">✅ Fairness Certified</Badge>
                  <Badge className="bg-blue-100 text-blue-700">⚖️ Clean-Slate</Badge>
                  <Badge className="bg-yellow-100 text-yellow-700">🔄 Auto-Update</Badge>
                </div>
                
                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Identity + Address</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Driving Record Check</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Criminal Background</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-brand-green" />
                    <span className="text-slate-700">Vehicle Insurance</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="text-brand-gray">24-48 hours</span>
                  <span className="font-bold text-brand-blue">$18/check</span>
                </div>
                
                <Button className="w-full bg-brand-blue hover:bg-blue-800" data-testid="adopt-delivery-workflow">
                  Adopt This Workflow
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/marketplace">
              <Button size="lg" className="bg-brand-blue hover:bg-blue-800" data-testid="view-all-templates">
                View All Templates
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />
      <Footer />
    </div>
  );
}
